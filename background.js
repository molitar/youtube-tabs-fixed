"use strict";
/* Youtube Tabs Fixed 2.0.31: bookmark backups.
 * Bookmarks live in the browser profile (places database), not in any site's or add-on's storage, so clearing site data,
 * cookie cleaners, containers or add-on reinstalls cannot remove them. Each snapshot is a folder inside
 * "Youtube Tabs Backup (do not delete)" in Other Bookmarks; its data is stored in the bookmark addresses of that folder. */
const ROOT_TITLE = "Youtube Tabs Backup (do not delete)";
const KEEP = { latest: 1, daily: 14, update: 5, restore: 5, manual: 10 };
const CHUNK = 30000;
const b64 = text => { const bytes = new TextEncoder().encode(text); let s = ""; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s); };
const unb64 = data => new TextDecoder().decode(Uint8Array.from(atob(data), c => c.charCodeAt(0)));

async function rootFolder(create) {
    const found = (await browser.bookmarks.search({ title: ROOT_TITLE })).filter(n => !n.url);
    if (found.length) return found[0];
    if (!create) return null;
    return browser.bookmarks.create({ parentId: "unfiled_____", title: ROOT_TITLE });
}
function parseTitle(title) {
    const p = String(title || "").split("|");
    if (p.length < 5 || !KEEP[p[0]]) return null;
    return { kind: p[0], time: Number(p[1]) || 0, day: p[2], tabCount: Number(p[3]) || 0, channelCount: Number(p[4]) || 0, version: p[5] || null };
}
async function list() {
    const root = await rootFolder(false);
    if (!root) return [];
    const kids = await browser.bookmarks.getChildren(root.id);
    return kids.filter(k => !k.url).map(k => { const m = parseTitle(k.title); return m ? Object.assign({ id: k.id }, m) : null; })
        .filter(Boolean).sort((a, b) => b.time - a.time);
}
async function prune() {
    const all = await list(), seen = {};
    for (const s of all) { seen[s.kind] = (seen[s.kind] || 0) + 1; if (seen[s.kind] > KEEP[s.kind]) { try { await browser.bookmarks.removeTree(s.id); } catch (e) {} } }
}
async function write(kind, snapshot) {
    if (!KEEP[kind] || !snapshot || !snapshot.tabs) return { ok: false };
    const existing = await list();
    if (kind === "daily" && existing.some(s => s.kind === "daily" && s.day === snapshot.day)) return { ok: true, skipped: true };
    if (kind === "update" && existing.some(s => s.kind === "update" && s.version === snapshot.version)) return { ok: true, skipped: true };
    const root = await rootFolder(true);
    const time = Date.now();
    const title = [kind, time, snapshot.day || "", snapshot.tabCount || 0, snapshot.channelCount || 0, snapshot.version || ""].join("|");
    const folder = await browser.bookmarks.create({ parentId: root.id, title });
    try {
        const data = b64(JSON.stringify({ badges: snapshot.badges || {}, tabs: snapshot.tabs || {} }));
        const parts = Math.max(1, Math.ceil(data.length / CHUNK));
        for (let i = 0; i < parts; i++)
            await browser.bookmarks.create({ parentId: folder.id, title: "part " + (i + 1) + "/" + parts, url: "https://youtube-tabs-fixed.invalid/#" + data.slice(i * CHUNK, (i + 1) * CHUNK) });
    } catch (e) { try { await browser.bookmarks.removeTree(folder.id); } catch (e2) {} return { ok: false, error: String(e) }; }
    // The new copy is complete: only now are older copies of the same kind pruned.
    await prune();
    return { ok: true, id: folder.id };
}
async function get(id) {
    const kids = (await browser.bookmarks.getChildren(id)).filter(k => k.url);
    kids.sort((a, b) => Number(/part (\d+)/.exec(a.title)?.[1] || 0) - Number(/part (\d+)/.exec(b.title)?.[1] || 0));
    const data = kids.map(k => k.url.split("#").slice(1).join("#")).join("");
    const parsed = JSON.parse(unb64(data));
    return { badges: parsed.badges || {}, tabs: parsed.tabs || {} };
}
browser.runtime.onMessage.addListener(msg => {
    if (!msg || typeof msg.type !== "string" || msg.type.indexOf("ytt-bk-") !== 0) return undefined;
    return (async () => {
        try {
            if (msg.type === "ytt-bk-write") return await write(msg.kind, msg.snapshot);
            if (msg.type === "ytt-bk-list") return { ok: true, list: await list() };
            if (msg.type === "ytt-bk-get") return Object.assign({ ok: true }, await get(String(msg.id)));
        } catch (e) { return { ok: false, error: String(e) }; }
        return { ok: false };
    })();
});

/* 2.0.38: which tabs are open, for this browser session only. storage.session is kept in memory and is gone when the
 * browser closes. One entry per tab, so that several YouTube pages cannot overwrite each other. */
const OPEN = "ytt-open-";
browser.runtime.onMessage.addListener(msg => {
    if (msg?.type === "ytt-open-list") return browser.storage.session.get(null).then(all => Object.keys(all).filter(k => k.startsWith(OPEN)).map(k => k.slice(OPEN.length)));
    if (msg?.type === "ytt-open-set") return msg.open ? browser.storage.session.set({ [OPEN + msg.id]: true }) : browser.storage.session.remove(OPEN + msg.id);
    return undefined;
});

/* 2.0.35: tell the page script when the user subscribes to or unsubscribes from a channel. Only YouTube's own
 * subscribe / unsubscribe requests are read, only for the channel ID in them; nothing is changed, kept or sent anywhere. */
const SUB_URLS = ["https://www.youtube.com/youtubei/v1/subscription/subscribe*", "https://www.youtube.com/youtubei/v1/subscription/unsubscribe*"];
const pendingSubs = new Map();
async function channelIdsFrom(requestBody) {
    const parts = ((requestBody && requestBody.raw) || []).map(p => p.bytes).filter(Boolean);
    let blob = new Blob(parts);
    const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
    if (head[0] === 0x1f && head[1] === 0x8b) blob = await new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).blob();
    const ids = JSON.parse(await blob.text()).channelIds;
    return Array.isArray(ids) ? ids.map(String) : [];
}
browser.webRequest.onBeforeRequest.addListener(d => {
    if (d.method === "POST") pendingSubs.set(d.requestId, channelIdsFrom(d.requestBody).catch(() => []));
}, { urls: SUB_URLS }, ["requestBody"]);
browser.webRequest.onErrorOccurred.addListener(d => { pendingSubs.delete(d.requestId); }, { urls: SUB_URLS });
browser.webRequest.onCompleted.addListener(async d => {
    const pending = pendingSubs.get(d.requestId);
    pendingSubs.delete(d.requestId);
    if (!pending || d.statusCode !== 200) return;
    const channelIds = await pending;
    if (!channelIds.length) return;
    const subscribed = /\/subscription\/subscribe/.test(d.url);
    // Every open YouTube tab forgets an unsubscribed channel, or an older tab would save it again
    for (const tab of await browser.tabs.query({}))
        browser.tabs.sendMessage(tab.id, { type: "ytt-subscription", subscribed, channelIds, here: tab.id === d.tabId }).catch(() => {});
}, { urls: SUB_URLS });

# Youtube Tabs Fixed

| Preview Builds | Release Builds | License | Downloads |
|:---:|:---:|:---:|:---:|
| [![Preview](https://img.shields.io/github/v/release/molitar/youtube-tabs-fixed?include_prereleases&label=preview&color=orange)](https://github.com/molitar/youtube-tabs-fixed/releases) | [![Download](https://img.shields.io/github/v/release/molitar/youtube-tabs-fixed?label=download&color=blue)](https://github.com/molitar/youtube-tabs-fixed/releases/latest) | [![License](https://img.shields.io/github/license/molitar/youtube-tabs-fixed?color=orange)](https://github.com/molitar/youtube-tabs-fixed/blob/main/LICENSE) | [![Downloads](https://img.shields.io/github/downloads/molitar/youtube-tabs-fixed/total?color=green)](https://github.com/molitar/youtube-tabs-fixed/releases) |

**Tidy up your YouTube subscription list with tabs, in Firefox.**

Youtube Tabs Fixed adds tabs to the Subscriptions list in YouTube's left-hand menu, so you can group channels, name and colour each tab, mark favourites, and hide the tabs you don't need right now.

This is a community-maintained fork of the original [Youtube Tabs](https://addons.mozilla.org/en-US/firefox/addon/youtube-tabs-/) by Geek Overdrive Studio. It keeps the original behaviour and fixes problems caused by YouTube interface changes.

## Features

- Create tabs inside the Subscriptions panel and file channels into them.
- Rename tabs, change their colours, reorder them and open or close them.
- Favourite a channel to have it listed first.
- A quick menu to file a new subscription as soon as you subscribe.
- Back up and restore your tabs with the import / export buttons in the help window (the **?** button in the Subscriptions header).

Your tab data is stored in your browser only, and is backed up automatically.

## What's new in 2.0.38

- **Works with YouTube's new sidebar**, where Subscriptions is a collapsible group. Tabs did not appear there at all. The previous sidebar still works.
- **Faster.** Tabs appear much sooner with many subscriptions, no longer need a page refresh, and stay in place when YouTube redraws its list.
- **All tabs start closed.** The ones you open stay open on every YouTube page until you close the browser.
- Subscribing to a channel asks which tab to put it in. Unsubscribing forgets its tab and favourite.
- The flyout for choosing a tab is wide enough to read, and its icons are visible in the light theme.
- Menus close when you click anywhere else, or press Esc.
- Automatic backups, see below.

See [CHANGELOG.md](CHANGELOG.md) for the full list.

## Automatic backups

Your tabs are stored in YouTube's own browser storage, which can be emptied by clearing site data, cookie cleaners, or switching container. Copies are therefore also kept in the extension's own storage and as bookmarks, in Other Bookmarks > "Youtube Tabs Backup (do not delete)":

- a copy of the latest state, **daily backups**, and a **backup with every update**;
- **automatic restore** when the tabs are found empty but a backup exists, with a short message at the top of the page;
- a **restore list** in the help window (the **?** in the Subscriptions header, under Automatic Backups); your current tabs are saved before any restore;
- a safeguard so an empty configuration never overwrites a good one. Deleting all your tabs on purpose is respected and they are not brought back.

You can still use the export / import buttons to keep your own backup file as well.

## Permissions

- **Bookmarks** and **storage**: for the automatic backups, and to remember which tabs are open until you close the browser.
- **Access to youtube.com** and **webRequest**, on YouTube only: to notice when you subscribe or unsubscribe. Requests are never changed or blocked.

## Planned

- **Drag and drop your own order.** Channels inside a tab are currently always sorted by favourite, status and then alphabetically. The plan is to let you drag a channel to wherever you want it inside its tab, and to keep that order (including in backups and in export / import files). Channels you have not moved would keep the automatic order, and there would be a way to go back to alphabetical.

## Installation

Download the latest `.xpi` from the [Releases](https://github.com/molitar/youtube-tabs-fixed/releases) page and open it in Firefox. Releases marked "Pre-release" are unsigned builds waiting for Mozilla: they install in Firefox Developer Edition, Nightly or ESR with `xpinstall.signatures.required` set to `false`, or can be loaded temporarily from `about:debugging`. Normal releases are signed by Mozilla and install in regular Firefox.

The extension only runs on `https://www.youtube.com/*` and collects no data.

## Support

Bug reports, questions and ideas are welcome: [GitHub Issues](https://github.com/molitar/youtube-tabs-fixed/issues). Please include your Firefox version and what you did before the problem appeared.

## Source

The extension is plain JavaScript and CSS with no build step: the `.xpi` is a zip of `manifest.json`, `background.js`, `youtube-tabs.js`, `tabs.css`, `help.html`, `iro.min.js` and the images.

## License

MIT License. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the original author's credit and the bundled iro.js library.

# Changelog

## 2.0.38 - 2026-12-23

### Changed

- **All tabs start closed.** Open the ones you want; they stay open on every YouTube page until you close the browser. Opening or closing a tab no longer rewrites your saved tabs.

## 2.0.37

### Fixed

- **Menus close when you click anywhere else, or press Esc.** The window for choosing a channel's tab ignored clicks outside it for the first few seconds, and clicks in the sidebar altogether.

## 2.0.36

### Fixed

- **The sidebar no longer goes blank when you subscribe**, and the tab you choose is always saved. The chooser is now a floating window that leaves the sidebar alone.
- **YouTube no longer lags or freezes.** YouTube redraws its whole subscription list for small changes, such as a new-video dot. That used to remove the tabs, and 2.0.35 then froze the page for several seconds to put them back. The tabs now have a list of their own that YouTube does not redraw.
- Collapsing the Subscriptions group no longer leaves a large empty space.

## 2.0.35

### Fixed

- **Tabs appear much sooner.** With hundreds of subscriptions, sorting them could take around ten seconds. It now takes a fraction of a second, and the add-on no longer waits for the whole page to load.
- **No more refreshing to get your tabs.** The add-on keeps trying until YouTube's sidebar is ready, and puts the tabs back if YouTube rebuilds the sidebar.
- **Subscribing asks where to put the channel again.** This works wherever the subscribe button is.
- **Unsubscribing forgets the channel**, including its tab and favorite, so subscribing again asks where to put it.
- YouTube no longer freezes for several seconds after you subscribe to a channel.

### Permissions

- Uses **webRequest**, on YouTube only, to notice when you subscribe or unsubscribe. Nothing is changed, recorded or sent anywhere.

## 2.0.34

### Fixed

- In YouTube's light theme, the icons in the flyout for choosing a tab, and on the button that opens it, are now visible.
- In the dark theme, the "Tabs" label in YouTube's new sidebar is now visible.

## 2.0.33

### Fixed

- In YouTube's new sidebar, tabs and channels no longer stretch past the edge of the sidebar when a channel has a long name.
- The flyout for choosing a tab now fits your tab names and shows more tabs at once.

## 2.0.32

### Fixed

- **Works with YouTube's new sidebar.** YouTube moved Subscriptions into a collapsible group, which stopped the add-on from starting, so tabs did not appear. Both the new and the previous sidebar are now supported.
- In the new sidebar, the help, import, export and new-tab buttons are in a "Tabs" row under the Subscriptions heading.

### Changed

- After you subscribe to a channel, the chooser lists all your tabs as buttons, with "No Tab / Unassigned" and "+ Create New Tab".

## 2.0.31

### Backups are now also kept as bookmarks

- Every save also writes a copy into your bookmarks (Other Bookmarks > "Youtube Tabs Backup (do not delete)"). Bookmarks live in the browser profile, so clearing site data, cookie cleaners, containers, reinstalling or updating the add-on cannot remove them.
- Kept: the latest copy, 14 daily copies, 5 per update and 5 "before a restore" copies. A new copy is complete before an older one is removed.
- Lost tabs now restore from the newest copy found anywhere (add-on storage or bookmarks).
- Fixed: an accidental empty state could be remembered as "the user deleted everything" and block restores. That is now only remembered when you delete your last tab yourself.
- The help window (?) lists all copies, from both places, with a Restore button.
- New permission: **bookmarks**.

## 2.0.30 - 2026-10-13

### New: automatic backups of your tabs

- **Your tabs are now backed up automatically.** A daily backup (the last seven days are kept) and an extra backup whenever the add-on updates. Everything is saved: tabs, names, colours, favourites and which channel is in which tab.
- **Lost tabs restore themselves.** If your tabs ever come back empty, for example after clearing site data, a cookie cleaner, a different container or an update, Youtube Tabs puts the latest copy back and shows a short message at the top of the page.
- **Restore an earlier day.** Open the help window (the **?** in the Subscriptions header) and look under **Automatic Backups**. Pick a backup and press Restore. Your current tabs are saved first, so you can always go back.
- **Safeguards.** An empty configuration can never overwrite a good one, and if you delete all your tabs on purpose they are not brought back.
- New permission: **storage**. It is used only for these backups, kept inside the extension. Nothing is sent anywhere.

## 2.0.29 - 2026-10-13

### Fixed

- **Tab panel no longer scrolls past the YouTube header.** The panel is clipped at the header, and the floating action button is hidden while you scroll.
- **The edit fly-out stays up long enough to use.** The button that opens the menu to edit, rename, recolour or change a channel's link now stays visible for 2.5 seconds after the pointer leaves, instead of a quarter of a second.
- **The fly-out is no longer hidden behind the video list.** Menus and the new-subscription chooser open above YouTube's layers, are kept inside the window, and no longer vanish when you first click.
- Assigning a new subscription waits up to 5 seconds for YouTube to list it, then closes the chooser.

### Added

- The add-on's properties page (and the help window) now link to this GitHub page for support.

## 2.0.23

Previous signed release on addons.mozilla.org (no changes recorded here).

# Changelog: halo.spaces for Windows

Changes in this fork compared with [halo.spaces](https://github.com/sruf79/halo-spaces). Upstream's
own release notes are on its [Releases](https://github.com/sruf79/halo-spaces/releases) page.

## Merged halo.spaces 3.44.1, 2026-12-09

**Tested with Thunderbird on Windows 11 at 125 % scaling: full light run 635/658. All remaining failures also fail on plain upstream on the same machine. Dark run skipped**

### ✨ New features
- **Merged upstream halo.spaces 3.44.1** (one-piece capsule buttons with new shadows, PST import, split code files, many fixes)
- **Inter font on Windows**, bundled by upstream to match Apple's SF Pro (replaces Segoe UI Variable in the interface; mail text and printouts keep Segoe UI Variable)
- **Windows changes carried into upstream's new file layout** (print in the context menu and whole-conversation print, add-on buttons in conversations, Alt menu bars, "On This PC", Favourites option, weather temperature)

### 🐛 Fixes
- **No "Say Thanks" PayPal / Buy Me a Coffee panel, no "Recommend"** in the help window or Settings (fork rule: no feedback or donate)
- **Removed translations of settings upstream dropped**

## Printing, 2026-11-15

**Tested with Thunderbird on Windows 11 at 125 % scaling: targeted checks pass (context menu, all conversation checks)**

### 🐛 Fixes
- **"Print…" back in the mail right-click menu on Windows** (the menu bar is hidden there, so Print had no visible place)
- **Printing a conversation prints all its messages in one printout**, not just one

## Merged halo.spaces 3.27.0, 2026-11-14

**Tested with Thunderbird 160 on Windows 11 at 125 % scaling: targeted checks pass, plus 168 checks of a partial full light run (stopped early)**

### ✨ New features
- **Merged upstream halo.spaces 3.27.0** (attachment tiles, Rules page, calendar search panel, multi-day bars, task Kanban, floating sidebar, appearance tiles …)
- **Windows changes carried into upstream's new file layout** (font, Alt menu bars, "On This PC", Favourites option, weather temperature, add-on buttons in conversations)

### 🐛 Fixes
- **Help window no longer scrolls by a fraction of a pixel at 125 % scaling**
- **Address book: the divider line in the toolbar row lines up with the list border at 125 % and 150 % scaling**
- **Weather symbol back between the calendar button and "+" in the Today pane** (the new version had moved it to its own row on Windows)
- **Removed upstream-only files** (donate link, the author's server workflows and agent hooks)
- **No "Say Thanks", "Recommend" or donation reminder dot** (fork rule: no feedback or donate)

## Merged halo.spaces 3.7.0 final, 2026-10-27

**Tested with Thunderbird 158 on Windows 11 at 125 % scaling: 256/256 checks pass in light mode**

### ✨ New features
- **Merged the final upstream halo.spaces 3.7.0** (fifth space, simpler welcome and settings, Send Later arrow next to Send)
- **Buttons of other add-ons (e.g. a translator) show in the mail header and in conversations**

### 🐛 Fixes
- **Empty "Send Later" capsule in the compose toolbar is gone**
- **Open-Meteo weather credit restored (`NOTICE.txt`, README)**

## Merged halo.spaces 3.6.0 and 3.7.0 pre-release, 2026-10-26

**Tested with Thunderbird 158 on Windows 11 at 125 % scaling: 246/246 checks pass in light and dark**

### ✨ New features
- **Merged upstream halo.spaces 3.6.0 and 3.7.0** (Undo Send, Send Later, Remind Me, Quick Reply, weather in the Today pane …)
- **Temperature next to the weather symbol in the Today pane**
- **Double-clicking a message opens it in its own window** (the tab bar is hidden; Esc or Ctrl+W close tabs)

### 🐛 Fixes
- **Buttons in the toolbar row react to clicks again** (Windows had treated them as part of the title bar)
- **Tests: line widths compared correctly at 125 % scaling**

## Merged halo.spaces 3.5.1, 2026-10-24

### ✨ New features
- **Merged upstream halo.spaces 3.5.1**
- **Alt menu bar as a full-width strip at the top of the window**
- **Option: all unified folders (Drafts, Trash, Spam …) in Favourites**

## First Windows version (based on halo.spaces 3.3.0), 2026-10-24

**Tested with Thunderbird 158 on Windows 11 at 125 % scaling: 197/197 checks pass in light and dark**

### ✨ New features
- **One-click install, update and uninstall (`halo-spaces.cmd`)**
- **Windows build without zsh (`build.py`)**
- **Segoe UI Variable as the Windows font**
- **≡ menu hidden like on macOS; Alt shows the menu bar**
- **Compose and event windows: menu bar only with Alt**
- **"On This PC" instead of "On My Mac"**
- **Settings → Appearance says "follow Windows"**
- **Updates come from this fork**

### 🐛 Fixes
- **Today pane title and "+" no longer overlap the window buttons**
- **Folder pane buttons in the right order and place**
- **"Add Location or Video Call" no longer cut off**
- **Help window not scrollable at 125 %/150 % scaling**
- **No thin bar on the space arrow at 125 %/150 % scaling**
- **Build no longer depends on the Windows code page**

### Removed
- **Send Feedback and Say Thanks buttons**
- **"Made for macOS" notice on Windows**

### Tests
- **Test suite runs natively on Windows**
- **Light runs are really light; accent colour pinned in the test profile**
- **Checks tolerate display scaling, a Monday week start and a second monitor**

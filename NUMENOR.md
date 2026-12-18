# Numenor changes

## Simplified UI

Quit the desktop dev app and run one of these commands from the repository root.

| Mode | Command |
| --- | --- |
| Simplified (default) | `bun run dev:desktop` |
| Full | `VITE_NUMENOR_UI=full bun run dev:desktop` |

Vite reads `VITE_NUMENOR_UI` at startup or build time. The desktop and web apps default to `simple`. Lab and end-to-end fixtures default to `full` for upstream tests. Set `VITE_NUMENOR_UI=simple` to preview the simplified controls in Lab.

Use `simplifiedUI` from [the Numenor runtime module](packages/app/src/runtime/numenor.ts) to gate presentation changes.

## Change index

Each entry summarizes one Numenor PR. During a rebase, use `git show REBASE_HEAD` to read the rationale and patch for the commit that stopped the rebase.

- **docs: document Numenor fork conventions** — Added branch, simplified UI, change tracking, and desktop dev loop guidance to [AGENTS.md](AGENTS.md).
- **feat(app): add the Numenor simplified UI flag** — Added a shared flag controlled by `VITE_NUMENOR_UI`.
- **feat(app): hide model controls in the simplified composer** — Hid the model, reasoning effort, and speed selectors for the single-model setup.
- **feat(app): hide shell shortcuts in the simplified composer** — Hid Shell command in the + menu and touch toolbar. Typing `!` still opens shell mode.
- **feat(app): hide the Build/Plan picker in the simplified composer** — Hid the agent dropdown on desktop and touch screens.
- **fix(build): declare `@types/node` where packages typecheck core and util** — Added the missing dev dependency to the nine packages whose typecheck reads `@opencode/core`/`@opencode/util` source, unbreaking `bun run check`.
- **feat(app): name the app Dax in window and page titles** — Added a brand file with the app name and used it for window titles, page titles, the Windows menu heading and the web manifest.
- **feat(ui): add the Dax theme and make it the default** — Added a light and dark Dax theme from the Numenor brand colours and made it the default theme and start-up background.
- **feat(ui): offer only the Dax theme** — Removed the other bundled themes from the app without deleting their files, and moved saved choices of them to Dax.
- **feat(desktop): name the packaged desktop app Dax** — Moved the per-channel product names into the brand file as Dax, Dax Beta and Dax Dev.
- **refactor(desktop): declare app IDs and package names in the brand file** — Moved the app IDs, protocol scheme, rpm package names and artifact prefix into the brand file, with the same values.
- **feat(desktop): name the local dev bundle Dax-Opencode-Dev** — Renamed the macOS bundle used by `bun run dev:desktop`; the next run re-signs it once.
- **feat(app): show the app name as Dax in every language** — Added a list of app-name strings that show Dax in every language without editing the locale files.
- **feat(app): select per-client values at build time** — Added a client file for per-client values, starting with the feedback link, selected by `VITE_NUMENOR_CLIENT`.
- **feat(app): replace the Discord report link on the error page** — Replaced the Discord report sentence and icon on the error page with a Help & feedback link.
- **feat(app): use the Numenor mark for favicons** — Replaced the shared favicon files with the Numenor N mark.
- **feat(desktop): use the Numenor mark for the production app icon** — Replaced the production desktop icon set with the Numenor N mark; dev and beta icons are unchanged.
- **feat(app): show a static Dax wordmark** — Added a static Dax wordmark for the connect, error, About and new-session screens; upstream's animated wordmark is no longer shown.
- **feat(desktop): update from the borb server per client** — Pointed packaged builds' update feed at `$NUMENOR_UPDATE_URL/<client>/<feed>/`, with the client from `VITE_NUMENOR_CLIENT` (`default` when unset); `script/pack.ts` fails unless both `NUMENOR_UPDATE_URL` and `VITE_NUMENOR_CLIENT` are set.
- **feat(plugin): register file editors by extension**. Plugins can render a workspace file in its native tab and load its contents. The app checks metadata with HEAD to avoid a second download.
- **feat(app): keep file editors mounted across tab switches**. Switching files preserves editor state. Editors receive a visibility flag when covered or hidden.
- **feat(plugin): open files in the native panel**. Plugins can open a file tab directly, select an existing tab or append one in the background.
- **feat(plugin): let editors hide file extensions in tab labels**. Editors can omit the final extension from the tab title while preserving the full file path.
- **fix(desktop): stop loading OpenCode's changelog after updates** — What's New loads from `VITE_NUMENOR_CHANGELOG_URL`. When unset or empty, Dax marks updates as seen and hides the release notes setting.
- **refactor(app): remove the unused animated wordmark** — Deleted the About page's animated OpenCode wordmark component and its one style rule; the static Dax wordmark replaced it.
- **docs: remove the README translations** — Deleted the 21 translated copies of the upstream OpenCode README and the language links in `README.md`.
- **refactor: remove stray upstream files** — Deleted an unreferenced screenshot, a third-party Korean IME install script kept beside the dependency patches, and an example migration directory with no package.
- **refactor(ui): remove the unused MP3 notification sounds** — Deleted the 39 `.mp3` copies of notification sounds that nothing loads; the app uses the `.aac` files, and the six `.mp3` files the terminal UI and a Lab page use are kept.
- **refactor(ui): remove the unused fonts** — Deleted the Inter and JetBrains Mono Nerd Font files in `packages/ui` that nothing loads; the app uses its own Inter and OpenMono files.
- **refactor(ui): remove the unused bundled themes** — Deleted the 46 upstream colour themes the app no longer loads, with their swatch table entries and test assertions; `dax.json` and `oc-2.json` remain.
- **refactor(app): remove the new-session wordmark game** — Deleted the pin-board and brick-breaker game behind the old grabbable wordmark, with its tests and Lab page, and its wiring in the new-session view; the static Dax wordmark already made it unreachable.
- **refactor(ui): remove the unused Logo component** — Deleted the OpenCode wordmark SVG component, which lost its last user with the wordmark game; `Mark` and `Splash` are unchanged.

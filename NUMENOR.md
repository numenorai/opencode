# Numenor changes

## Simplified UI

Quit the desktop dev app and run one of these commands from the repository root.

| Mode | Command |
| --- | --- |
| Simplified (default) | `bun run dev:desktop` |
| Full | `VITE_NUMENOR_UI=full bun run dev:desktop` |

Vite reads `VITE_NUMENOR_UI` at startup or build time. The desktop and web apps default to `simple`. Lab and end-to-end fixtures default to `full` for upstream tests. Set `VITE_NUMENOR_UI=simple` to preview the simplified controls in Lab.

Use `simplifiedUI` from [the Numenor runtime module](packages/app/src/runtime/numenor.ts) to gate presentation changes.

## Syncing with upstream

This fork ships only the desktop app, so upstream material it does not ship is deleted here. Upstream keeps changing those paths: a sync stops on each deleted file upstream edited, and brings back each file upstream added. After every sync, delete every path listed below again with `git rm -r --ignore-unmatch <path>`. If `bun.lock` conflicts, take upstream's version and run `bun install`.

- **refactor: remove the VS Code extension** — `sdks/`: upstream's extension that opened or focused an opencode terminal in VS Code and inserted file references into it.
- **refactor: remove the Salesforce project** — `salesforce/`: upstream's Salesforce metadata that defined Console signup fields and a lead source for its CRM records.
- **refactor: remove the OpenCode mark images** — `packages/identity/`: six image files of the OpenCode mark, in light and dark and three sizes.
- **refactor: remove the Nix packaging** — `flake.nix`, `flake.lock`, `nix/`, `.github/nix-hashes/` and the workflows `check-nix.yml`, `bot-nix-hashes.yml` and `check-bot-scope.yml`: upstream's Nix packages and development shells for the CLI and desktop app, and the bot that kept their dependency hashes current.
- **refactor: remove the terminal daemon source** — `packages/process-daemon/`, `.github/actions/prefetch-ghostty/`, `.github/release/publish-process-daemon.sh` and the workflows `check-process-daemon.yml` and `release-process-daemon.yml`: the Rust source of the `@opencode/pty` terminal daemon and the automation that built and published it. The app uses the published npm package.
- **refactor: remove the optional plugins** — `packages/plugins/`: a Figma integration and three artifact-storage plugins for Cloudflare, S3 and Vercel, which users installed from git and the app never bundled.
- **refactor: remove upstream's hosted services** — `services/`, the workflows `deploy.yml`, `deploy-site.yml`, `deploy-files.yml`, `deploy-update.yml` and `check-docs.yml`, and in `.github/release/` the `deploy-*.sh` scripts, `cf/`, `wrangler/` and `targets/`: the opencode.ai website and docs, the update-feed and file-download workers, the statistics site and the legacy share host, with their Cloudflare deploys.
- **refactor: remove the web-only packages** — `packages/data/`, `packages/nav-menus/`, `packages/locale/` and `script/check-greys.ts`: the opencode.ai statistics site, the shared site header and locale helpers used only by upstream's websites, and the lint that kept those sites' greys on one scale.
- **refactor(ui): remove the website's favicon component and social images** — `packages/ui/src/components/favicon.tsx` and `favicon.lab.tsx`, `packages/ui/src/assets/images/social-share-zen.png` with its link in `packages/app/public/`, and `social-share-black.png`: a head-tag component and two social preview images whose last user was upstream's website.
- **refactor: remove the Rust mirror of the AI library** — `packages/ai-rs/` and the workflows `check-ai-rs.yml` and `release-ai-rs.yml`: `opencode-ai`, a Rust crate that mirrored `packages/ai`, with its checks and crates.io release.
- **refactor: remove the Rust CLI** — `packages/cli-rs/`, the workflows `check-cli-rs.yml` and `release-cli-rs.yml`, and in `.github/release/` the scripts `plan-native.sh`, `publish-native.sh` and `sign-native-macos.sh`: upstream's Rust rewrite of the terminal client, with its checks and native release. The app ships the TypeScript CLI.
- **refactor(ui): remove the OpenCode social preview image** — `packages/ui/src/assets/images/social-share.png` with its link in `packages/app/public/`, and the `og:image` and `twitter:image` tags in the app and desktop `index.html`: upstream's "opencode" banner for link previews, which the desktop app never shows.

## Change index

Entries are grouped by area, so add each new PR summary to the matching section. During a rebase, use `git show REBASE_HEAD` to read the rationale and patch for the commit that stopped the rebase.

### Simplified UI

- **feat(app): add the Numenor simplified UI flag** — Added a shared flag controlled by `VITE_NUMENOR_UI`.
- **feat(app): hide model controls in the simplified composer** — Hid the model, reasoning effort, and speed selectors for the single-model setup.
- **feat(app): hide shell shortcuts in the simplified composer** — Hid Shell command in the + menu and touch toolbar. Typing `!` still opens shell mode.
- **feat(app): hide the Build/Plan picker in the simplified composer** — Hid the agent dropdown on desktop and touch screens.

### Naming and identity

- **feat(app): name the app Dax in window and page titles** — Added a brand file with the app name and used it for window titles, page titles, the Windows menu heading and the web manifest.
- **feat(desktop): name the packaged desktop app Dax** — Moved the per-channel product names into the brand file as Dax, Dax Beta and Dax Dev.
- **refactor(desktop): declare app IDs and package names in the brand file** — Moved the app IDs, protocol scheme, rpm package names and artifact prefix into the brand file, with the same values.
- **feat(desktop): name the local dev bundle Dax-Opencode-Dev** — Renamed the macOS bundle used by `bun run dev:desktop`; the next run re-signs it once.
- **feat(app): show the app name as Dax in every language** — Added a list of app-name strings that show Dax in every language without editing the locale files.
- **feat(app): name the app Dax in the voice prompts** — The two voice assistant prompts take the app name from the brand file, so the assistant no longer introduces itself as OpenCode's. Dax does not ship voice yet, so this is future-proofing.
- **feat(desktop): name exported log archives after Dax** — Export Logs writes `dax-debug-<stamp>.zip` to Downloads, taking the name from the brand file, in place of `opencode-debug-<stamp>.zip`.
- **feat(desktop): give Dax its own app IDs** — Changed the app IDs to `ai.numenor.dax`, `ai.numenor.dax.beta` and `ai.numenor.dax.dev`, so Dax no longer shares a profile folder or single-instance lock with OpenCode Desktop, and gave unpackaged Windows runs the AppUserModelID `ai.numenor.dax.local`.
- **feat(desktop): open dax:// links** — Registered `dax://` as the app's link scheme. The link parsers still accept `opencode://`, and the browser pane refuses to hand `dax:` links to the OS, as it does for `opencode:`.
- **feat(desktop): name Dax's packages and installers** — Renamed the rpm packages to `dax`, `dax-beta` and `dax-dev` and the installer file prefix to `dax-desktop` (for example `dax-desktop-mac-arm64.dmg`). The deb name and upstream's legacy `opencode-desktop.desktop` file are unchanged.

### Theme, icons and wordmark

- **feat(ui): add the Dax theme and make it the default** — Added a light and dark Dax theme from the Numenor brand colours and made it the default theme and start-up background.
- **feat(ui): offer only the Dax theme** — Removed the other bundled themes from the app without deleting their files, and moved saved choices of them to Dax.
- **feat(app): use the Numenor mark for favicons** — Replaced the shared favicon files with the Numenor N mark.
- **feat(desktop): use the Numenor mark for the production app icon** — Replaced the production desktop icon set with the Numenor N mark; dev and beta icons are unchanged.
- **feat(app): show a static Dax wordmark** — Added a static Dax wordmark for the connect, error, About and new-session screens; upstream's animated wordmark is no longer shown.
- **feat(app): use the bundled Numenor mark for notifications** — Notifications load the app's own `favicon-96x96-v3.png` instead of fetching OpenCode's favicon from opencode.ai, on desktop and web.
- **feat(app): draw the Numenor wordmark in place of the pixel Dax one** — The shared wordmark component draws the Numenor wordmark from the brand kit, letters in the surrounding text colour and the squiggle in Numenor red, inside the same box, so the connect, error, About and new-session screens need no change.
- **feat(desktop): show the Numenor wordmark on the startup screen** — Both the first-launch and later-launch splash show the Numenor wordmark at full strength where the new-session wordmark sits, and draw its red squiggle in over 0.6 s; with reduced motion it is static. Upstream's outline wordmark and "O" mark are no longer shown, and `startup/splash.css` is left unreferenced.
- **feat(app): raise the wordmark's contrast** — The wordmark is drawn at full strength on the About and error pages and at 90% of the icon grey on the new-session screen, where upstream drew it as a faint watermark (12% to 20%). Letters now measure at least 3:1 against the background in both themes.
- **feat(app): show the Numenor N mark in the empty file panel** — Added the compact N mark with its red squiggle and used it in the empty file panel in place of OpenCode's "O" mark, at the same size and faintness.

### Settings and tips

- **feat(app): remove the links to OpenCode's docs from Settings** — Removed the themes "Learn more" link from Appearance and the "Add skills" links from the global and project Skills lists, which opened opencode.ai's documentation.
- **feat(app): remove the Interface sounds switch** — Removed the switch and its settings-search entry from Notifications; it only controlled the sounds of upstream's wordmark game, which the app no longer shows. The stored setting is kept.
- **feat(app): remove the Browse and Hex tips** — Removed the two tip toasts that advertised upstream's browser extension and Anomaly's Hex app, with the installed-app check only the Hex tip used. The tip queue stays, with no tips in it.
- **feat(app): remove the provider tip** — Removed the "Connect to 75+ providers…" line from the bottom of the home and new-session screens in both UI modes, and deleted `providers/connect/tip.tsx` with its mounts and tests. The Connect provider dialog stays reachable from the model picker and `/connect`.

### Help and feedback

- **feat(app): select per-client values at build time** — Added a client file for per-client values, starting with the feedback link, selected by `VITE_NUMENOR_CLIENT`.
- **feat(app): replace the Discord report link on the error page** — Replaced the Discord report sentence and icon on the error page with a Help & feedback link.
- **feat(app): send feedback to help@numenor.ai** — Pointed the default feedback link, used by Settings, the home screen, the titlebar and the error page, at `mailto:help@numenor.ai`.
- **feat(desktop): point the Help menu at Numenor support** — Removed the Documentation, Support Forum and Report a Bug items. Share Feedback opens the same feedback link as the in-app buttons, per client, through the client alias now applied to the Electron main build.

### About and notices

- **feat(app): remove upstream's credits from About** — Removed the writer and illustrator credits, the contributor count with its request to GitHub, the publication lines and the Anomaly brush from the About page, and deleted `settings/about/contributors.ts`, its test and `anomaly-brush.svg`.
- **feat(app): show OpenCode's MIT notice in Third-party notices** — Added an OpenCode entry, first in the list, with the copyright line and licence text copied verbatim from `LICENSE`, so the app carries the notice the MIT licence requires of copies.
- **feat(app): show Numenor's website, copyright and attribution in About** — The About page links to numenor.ai, reads "© Numenor, Inc." and "Based on OpenCode" with a link to upstream, and no longer shows OpenCode's trademark line and tagline. The website and copyright text are fixed in every language.

### Updates and packaging

- **feat(desktop): update from the borb server per client** — Pointed packaged builds' update feed at `$NUMENOR_UPDATE_URL/<client>/<feed>/`, with the client from `VITE_NUMENOR_CLIENT` (`default` when unset); `script/pack.ts` fails unless both `NUMENOR_UPDATE_URL` and `VITE_NUMENOR_CLIENT` are set.
- **feat(desktop): set Numenor as the desktop package author** — Set the author to Numenor, Inc. with help@numenor.ai and the homepage to numenor.ai in `packages/desktop/package.json`; packaged builds take their copyright line and installer metadata from these.
- **feat(desktop): describe Dax in the Linux metainfo** — The metainfo generated for deb and rpm packages names Numenor, Inc. as developer, links numenor.ai and the fork's repository, summarises the app as "Dax by Numenor", and drops upstream's issue tracker link and screenshot. Linux builds are not shipped; this keeps the file from advertising OpenCode if one is made.
- **fix(desktop): stop loading OpenCode's changelog after updates** — What's New loads from `VITE_NUMENOR_CHANGELOG_URL`. When unset or empty, Dax marks updates as seen and hides the release notes setting.

### Plugin file editors

- **feat(plugin): register file editors by extension**. Plugins can render a workspace file in its native tab and load its contents. The app checks metadata with HEAD to avoid a second download.
- **feat(app): keep file editors mounted across tab switches**. Switching files preserves editor state. Editors receive a visibility flag when covered or hidden.
- **feat(plugin): open files in the native panel**. Plugins can open a file tab directly, select an existing tab or append one in the background.
- **feat(plugin): let editors hide file extensions in tab labels**. Editors can omit the final extension from the tab title while preserving the full file path.

### Fork setup and build

- **docs: document Numenor fork conventions** — Added branch, simplified UI, change tracking, and desktop dev loop guidance to [AGENTS.md](AGENTS.md).
- **fix(build): declare `@types/node` where packages typecheck core and util** — Added the missing dev dependency to the nine packages whose typecheck reads `@opencode/core`/`@opencode/util` source, unbreaking `bun run check`.

### Removed upstream code and assets

- **refactor(app): remove the unused animated wordmark** — Deleted the About page's animated OpenCode wordmark component and its one style rule; the static Dax wordmark replaced it.
- **docs: remove the README translations** — Deleted the 21 translated copies of the upstream OpenCode README and the language links in `README.md`.
- **refactor: remove stray upstream files** — Deleted an unreferenced screenshot, a third-party Korean IME install script kept beside the dependency patches, and an example migration directory with no package.
- **refactor(ui): remove the unused MP3 notification sounds** — Deleted the 39 `.mp3` copies of notification sounds that nothing loads; the app uses the `.aac` files, and the six `.mp3` files the terminal UI and a Lab page use are kept.
- **refactor(ui): remove the unused fonts** — Deleted the Inter and JetBrains Mono Nerd Font files in `packages/ui` that nothing loads; the app uses its own Inter and OpenMono files.
- **refactor(ui): remove the unused bundled themes** — Deleted the 46 upstream colour themes the app no longer loads, with their swatch table entries and test assertions; `dax.json` and `oc-2.json` remain.
- **refactor(app): remove the new-session wordmark game** — Deleted the pin-board and brick-breaker game behind the old grabbable wordmark, with its tests and Lab page, and its wiring in the new-session view; the static Dax wordmark already made it unreachable.
- **refactor(ui): remove the unused Logo component** — Deleted the OpenCode wordmark SVG component, which lost its last user with the wordmark game; `Mark` and `Splash` are unchanged.

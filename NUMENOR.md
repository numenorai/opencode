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
- **feat(app): add a file kind for `.pls` workbooks** — Gave `.pls` files the `pls` kind, so a plugin's `FileViewer` can list it. With no such viewer loaded, the file opens as source, as before.

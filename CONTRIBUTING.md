# Contributing to Dax

This fork of OpenCode ships the Dax desktop app. See [AGENTS.md](AGENTS.md) for the fork's rules and [NUMENOR.md](NUMENOR.md) for its changes.

## Development

Use the Bun version specified by `packageManager` in the root [package.json](package.json) and make sure Node.js is on your `PATH` so `bun run dev:desktop` can launch electron-vite with `node`.

From the repository root, install dependencies and start Dax with the simplified UI.

```sh
bun install
bun run dev:desktop
```

To switch to the full UI, quit the desktop dev app and relaunch it from the repository root.

```sh
VITE_NUMENOR_UI=full bun run dev:desktop
```

## Verification

Run the full lint and type checks from the repository root. `bun run check` runs `bun run lint`, then `bun run typecheck` for every package.

```sh
bun run check
```

Run tests, and the typecheck while iterating, from the affected package rather than the repository root.

```sh
cd packages/core
bun run test
bun typecheck
```

For GUI package changes, also run `bun run lint:changed` from the root.

## Pull requests

- Base your branch on `origin/numenor` and target `numenor`. For stacked PRs, use the preceding branch as the base.
- Keep each PR focused on one change and use a `type(scope): summary` title.
- Fill in the [pull request template](.github/pull_request_template.md). Issues are disabled on this fork, so under `### Issue for this PR`, write `N/A` or link a related PR.
- Add one line to the [change index](NUMENOR.md#change-index) with the PR title and a short description of the change.

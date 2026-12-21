# Dax

Dax is [Numenor](https://numenor.ai)'s desktop app for working with AI agents. It's built on [OpenCode](https://github.com/anomalyco/opencode).

Numenor maintains this fork. The OpenCode team did not build Dax and is not affiliated with it.

We ship only the desktop app from this repository. [NUMENOR.md](NUMENOR.md) lists the changes from upstream.

## Run from source

You need the Bun version specified by `packageManager` in [package.json](package.json) and Node.js on your `PATH` because `bun run dev:desktop` uses `node` to launch Electron Vite.

From the repository root, run both commands in order.

```sh
bun install
bun run dev:desktop
```

For more development instructions, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Help

Email [help@numenor.ai](mailto:help@numenor.ai).

## License

Dax uses the [MIT License](LICENSE), which retains OpenCode's copyright notice.

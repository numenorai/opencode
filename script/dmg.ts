#!/usr/bin/env bun

import { $ } from "bun"
import { exists } from "node:fs/promises"
import path from "node:path"

// Builds an installable macOS DMG from this checkout: this checkout's CLI, the desktop app, the unsigned
// pack, then the release signing script as a dry run, which signs ad-hoc and skips notarization. Gatekeeper
// rejects the result anywhere it is downloaded; it launches on the machine that built it, because a locally
// created DMG is never quarantined. See packages/desktop/README.md.
const root = path.resolve(import.meta.dir, "..")
process.chdir(root)

if (process.platform !== "darwin") throw new Error("A macOS DMG can only be built on macOS")

const target = process.env["OPENCODE_TARGET"] ?? (process.arch === "arm64" ? "darwin-arm64" : "darwin-x64")
if (!target.startsWith("darwin-")) throw new Error(`Not a macOS target: ${target}`)

const arch = target.slice("darwin-".length)
const channel = process.env["OPENCODE_CHANNEL"] ?? "dev"
const env = { ...process.env, OPENCODE_TARGET: target, OPENCODE_CHANNEL: channel }
const out = path.join(root, "dist/desktop")

// The desktop build bundles packages/cli/dist when it holds the target, so build it first. Skip that to
// bundle whatever is already there, or to let a dev build download the published CLI.
if (!process.argv.includes("--skip-cli")) {
  console.log(`\n=== cli ${target} ===\n`)
  // --skip-install: a single-target build never loads the other platforms' native packages.
  await $`bun run script/build.ts --skip-install`.cwd(path.join(root, "packages/cli")).env(env)
}

console.log(`\n=== desktop ${channel} ===\n`)
await $`bun run build`.cwd(path.join(root, "packages/desktop")).env(env)

// A dev build downloads the published CLI when packages/cli/dist holds none, so report what got bundled.
const version = path.join(root, "packages/desktop/resources/opencode-cli.version")
console.log(`\nbundled cli: ${(await exists(version)) ? (await Bun.file(version).text()).trim() : "unknown"}`)

await $`bun run pack`.cwd(path.join(root, "packages/desktop")).env(env)

console.log(`\n=== dmg ===\n`)
await $`bash .github/release/sign-desktop-macos.sh ${out} ${path.join(out, `opencode-desktop-mac-${arch}.app.tar`)}`.env(
  {
    ...env,
    OPENCODE_DRY_RUN: "true",
  },
)

console.log(`\n${path.join(out, `opencode-desktop-mac-${arch}.dmg`)}`)
console.log("Not notarized: install it on this machine only.\n")

export const appName = "Dax"

export const appTheme = "dax"

export const appNames = {
  local: `${appName} Dev`,
  dev: `${appName} Dev`,
  beta: `${appName} Beta`,
  prod: appName,
}

// Unpackaged runs (`local`) share the dev channel's ID so they reuse its profile directory.
export const appIDs = {
  local: "ai.opencode.desktop.dev",
  dev: "ai.opencode.desktop.dev",
  beta: "ai.opencode.desktop.beta",
  prod: "ai.opencode.desktop",
}

// The macOS bundle `bun run dev:desktop` runs; its Dock name comes from the bundle, not `appNames.local`.
export const devBundleName = "Dax-Opencode-Dev"

export const localAppUserModelID = "ai.opencode.desktop.local"

export const protocolScheme = "opencode"

export const rpmPackageNames = {
  dev: "opencode-dev",
  beta: "opencode-beta",
  prod: "opencode",
}

export const artifactPrefix = "opencode-desktop"

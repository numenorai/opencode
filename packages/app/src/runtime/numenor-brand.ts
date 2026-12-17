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

export const localAppUserModelID = "ai.opencode.desktop.local"

export const protocolScheme = "opencode"

export const rpmPackageNames = {
  dev: "opencode-dev",
  beta: "opencode-beta",
  prod: "opencode",
}

export const artifactPrefix = "opencode-desktop"

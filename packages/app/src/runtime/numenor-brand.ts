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
  local: "ai.numenor.dax.dev",
  dev: "ai.numenor.dax.dev",
  beta: "ai.numenor.dax.beta",
  prod: "ai.numenor.dax",
}

// The macOS bundle `bun run dev:desktop` runs; its Dock name comes from the bundle, not `appNames.local`.
export const devBundleName = "Dax-Opencode-Dev"

export const localAppUserModelID = "ai.numenor.dax.local"

// Parsers also accept opencode:// for compatibility with previously shared links.
export const protocolScheme = "dax"

export const rpmPackageNames = {
  dev: "opencode-dev",
  beta: "opencode-beta",
  prod: "opencode",
}

export const artifactPrefix = "opencode-desktop"

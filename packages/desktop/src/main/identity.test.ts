import { expect, test } from "bun:test"
import { appIDs, localAppUserModelID } from "@opencode/app/brand"
import { isCollidingDevShortcut, resolveIdentity } from "./identity"

test.each([
  {
    channel: "dev",
    packaged: true,
    appName: "Dax Dev",
    appID: appIDs.dev,
    appUserModelID: appIDs.dev,
  },
  {
    channel: "beta",
    packaged: true,
    appName: "Dax Beta",
    appID: appIDs.beta,
    appUserModelID: appIDs.beta,
  },
  {
    channel: "prod",
    packaged: true,
    appName: "Dax",
    appID: appIDs.prod,
    appUserModelID: appIDs.prod,
  },
  {
    channel: "local",
    packaged: false,
    appName: "Dax Dev",
    appID: appIDs.local,
    appUserModelID: localAppUserModelID,
  },
  {
    channel: "dev",
    packaged: false,
    appName: "Dax Dev",
    appID: appIDs.dev,
    appUserModelID: localAppUserModelID,
  },
] as const)(
  "identity for $channel (packaged=$packaged) isolates unpackaged AUMID from installed channels",
  ({ channel, packaged, appName, appID, appUserModelID }) => {
    expect(resolveIdentity(channel, packaged)).toEqual({ appName, appID, appUserModelID })
  },
)

const installedExe = "C:\\Users\\user\\AppData\\Local\\Programs\\ai.opencode.desktop.dev\\OpenCode Dev.exe"

const devElectron = "D:\\repo\\node_modules\\electron\\dist\\electron.exe"

test.each([
  {
    name: "unpackaged Electron.lnk claiming the installed dev AUMID",
    shortcut: { appUserModelId: "ai.opencode.desktop.dev", target: devElectron },
    expected: true,
  },
  {
    name: "case-insensitive AUMID match",
    shortcut: { appUserModelId: "AI.OpenCode.Desktop.Dev", target: devElectron },
    expected: true,
  },
  {
    name: "unpackaged Electron.lnk with the isolated local AUMID",
    shortcut: { appUserModelId: "ai.opencode.desktop.local", target: devElectron },
    expected: false,
  },
  {
    name: "unrelated app shortcut",
    shortcut: { appUserModelId: "com.example.other", target: devElectron },
    expected: false,
  },
  {
    name: "shortcut without an AUMID",
    shortcut: { target: devElectron },
    expected: false,
  },
  {
    name: "shortcut targeting the installed executable itself",
    shortcut: { appUserModelId: "ai.opencode.desktop.dev", target: installedExe.toLowerCase() },
    expected: false,
  },
])("isCollidingDevShortcut returns $expected for $name", ({ shortcut, expected }) => {
  expect(isCollidingDevShortcut(shortcut, "ai.opencode.desktop.dev", installedExe)).toBe(expected)
})

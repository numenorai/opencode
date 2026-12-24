import { appName } from "./numenor-brand"

// Keys whose "OpenCode" names the app the user is running. Keys that name OpenCode's own services or the upstream
// product (the OpenCode provider, Go, Console, Free, trademark and server-version messages) stay off this list.
const appKeys = [
  "desktop.microphoneUsage",
  "desktop.cameraUsage",
  "desktop.documentsFolderUsage",
  "desktop.desktopFolderUsage",
  "desktop.downloadsFolderUsage",
  "desktop.networkVolumesUsage",
  "desktop.removableVolumesUsage",
  "desktop.menu.app",
  "desktop.menu.ariaLabel",
  "desktop.recovery.loadFailed",
  "desktop.recovery.terminated",
  "desktop.recovery.unresponsive",
  "desktop.backgroundNotice.message",
  "voice.assistant",
  "dialog.provider.description",
  "dialog.mcp.signIn.description",
  "provider.connect.apiKey.description",
  "provider.connect.oauth.paste.description",
  "provider.connect.chatgptWelcome.description",
  "provider.connect.chatgptUsageLimit.request",
  "error.chain.mcpFailed",
  "tips.browse.description",
  "project.settings.name.description",
  "project.settings.extensions.empty.mcps.description",
  "project.settings.extensions.empty.plugins.description",
  "project.settings.extensions.empty.skills.description",
  "settings.about.description",
  "settings.about.copyright",
  "settings.about.website",
  "settings.about.notices.description",
  "settings.general.row.language.description",
  "settings.general.row.colorScheme.description",
  "settings.general.row.theme.description",
  "settings.general.row.smoothScrolling.description",
  "settings.general.row.keepServiceRunning.description",
  "settings.workspaces.empty.description",
  "settings.secrets.dialog.description",
  "settings.secrets.field.value.description",
  "settings.secrets.dock.hint",
  "deepLink.open.description",
]

const appKeySet: ReadonlySet<string> = new Set(appKeys)

// Not token swaps: the app menu label is the bare name even where a translation wraps it in a sentence (dv), and the
// About line is Numenor's own.
const fixedMessages = new Map([
  ["desktop.menu.app", appName],
  ["settings.about.description", `${appName} by Numenor`],
  ["settings.about.copyright", "© Numenor, Inc."],
  ["settings.about.website", "numenor.ai"],
])

// Every locale writes the name in Latin script, including attached forms such as "OpenCode-Menü" and "OpenCodeが".
export function brandMessage(key: string, message: string) {
  return fixedMessages.get(key) ?? (appKeySet.has(key) ? message.replaceAll("OpenCode", appName) : message)
}

export function brandDictionary<Key extends string>(dictionary: Readonly<Record<Key, string>>) {
  const source: Readonly<Record<string, string>> = dictionary

  const branded: Readonly<Record<Key, string>> = {
    ...dictionary,
    ...Object.fromEntries(appKeys.flatMap((key) => (key in source ? [[key, brandMessage(key, source[key])]] : []))),
  }

  return branded
}

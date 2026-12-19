export function hiddenProvider(id: string, connected = false) {
  return !connected && (id === "opencode" || id === "opencode-go")
}

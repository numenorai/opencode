import daxThemeJson from "./themes/dax.json"
import type { DesktopTheme } from "./types"

// SAFETY: dax.json follows desktop-theme.schema.json; JSON modules only widen its colors to `string`, and
// v2/resolve.test.ts resolves the same file as a DesktopTheme.
export const numenorTheme = daxThemeJson as DesktopTheme

// Stands in for upstream's glob over ./themes so the other bundled themes stay out of the build.
export const numenorThemeFiles = {
  [`./themes/${numenorTheme.id}.json`]: () => Promise.resolve({ default: numenorTheme }),
}

// A stored id naming an upstream theme this build does not offer would otherwise wait for a theme that never registers.
// The replacement is stored so the preload script stops painting that theme's background on later starts.
export function numenorThemeId(
  key: string,
  upstream: ReadonlyMap<string, string>,
  read: (key: string) => string | null,
  write: (key: string, value: string) => void,
) {
  const stored = read(key)

  if (!stored || stored === numenorTheme.id || !upstream.has(stored)) return stored
  write(key, numenorTheme.id)

  return numenorTheme.id
}

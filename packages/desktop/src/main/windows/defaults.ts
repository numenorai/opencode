import { desktopZoomLevels } from "@opencode/app/desktop-menu"
import { nativeTheme, systemPreferences, type BrowserWindowConstructorOptions } from "electron"
import { Predicate } from "effect"
import daxTheme from "../../../../ui/src/theme/themes/dax.json"
import { BACKGROUND_COLOR_KEY, ZOOM_LEVEL_KEY } from "../storage/keys"
import { getStore } from "../storage/store"

// Frame defaults shared by the early window (created on ready, before the renderer exists) and the
// full window setup in appearance.ts, so both draw the same frame.

// Match the renderer's 36px titlebar plus its former 8px content inset.
export const titlebarHeight = 44

export function tone() {
  return nativeTheme.shouldUseDarkColors ? "dark" : "light"
}

// The colour the renderer reported on its last run, or the default theme's for the system tone, so
// a window shown before the renderer paints already matches the renderer background.
export function storedBackgroundColor() {
  const saved = savedBackgroundColor()

  if (saved !== undefined) return saved
  const dark = tone() === "dark"

  return dark ? daxTheme.dark.v2Overrides["v2-grey-1200"] : daxTheme.light.v2Overrides["v2-grey-100"]
}

// The colour the renderer reported on its last run, if it ever did.
export function savedBackgroundColor() {
  const stored = getStore().get(BACKGROUND_COLOR_KEY)

  return Predicate.isString(stored) ? stored : undefined
}

// The zoom level chosen in settings or with Zoom In and Zoom Out, or 100% when none was saved.
export function storedZoomLevel() {
  const stored = getStore().get(ZOOM_LEVEL_KEY)

  return desktopZoomLevels.find((level) => level === stored) ?? 1
}

export function titlebarOverlay(mode: "light" | "dark" = tone(), zoom = 1) {
  return {
    color: "#00000000",
    symbolColor: captionSymbolColor(mode),
    height: Math.max(titlebarHeight, Math.round(titlebarHeight * zoom)),
  }
}

// A Windows contrast theme repaints the page in system colours (`forced-colors`), whatever theme the app picked, so the
// caption buttons draw in the theme's window text colour too instead of the app theme's black or white.
function captionSymbolColor(mode: "light" | "dark") {
  if (process.platform === "win32" && nativeTheme.shouldUseHighContrastColors)
    return systemPreferences.getColor("window-text")

  return mode === "dark" ? "white" : "black"
}

// macOS and Windows hide the titlebar; Windows draws its window controls in an overlay sized to the zoom.
export function platformFrame(mode: "light" | "dark", zoom: number) {
  const frame: BrowserWindowConstructorOptions = {}

  if (process.platform === "darwin") {
    frame.titleBarStyle = "hidden"
    frame.trafficLightPosition = { x: 14, y: 14 }
  }

  if (process.platform === "win32") {
    frame.frame = false
    frame.titleBarStyle = "hidden"
    frame.titleBarOverlay = titlebarOverlay(mode, zoom)
  }

  return frame
}

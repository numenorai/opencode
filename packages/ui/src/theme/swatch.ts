import { contrastRatio, hexToOklch, oklchToHex } from "./color"
import type { ResolvedMode } from "./machine"
import type { DesktopTheme, HexColor, ResolvedV2Theme } from "./types"
import { resolveThemeVariantV2 } from "./v2/resolve"

export type ThemeSwatchColors = {
  readonly sidebar: string
  readonly stage: string
  readonly surface: string
  readonly primary: string
  readonly accent: string
}

const MIN_SWATCH_CONTRAST = 3.2

const SIGNATURE_OVERRIDES = new Map<string, Readonly<Record<ResolvedMode, readonly [HexColor, HexColor]>>>([
  ["oc-2", { dark: ["#e4e5e9", "#3b5cf6"], light: ["#034cff", "#171717"] }],
  ["gruvbox", { dark: ["#fabd2f", "#fb4934"], light: ["#b57614", "#9d0006"] }],
  ["monokai", { dark: ["#a6e22e", "#f92672"], light: ["#5e8b00", "#d91c5c"] }],
  ["zenburn", { dark: ["#cc9393", "#7f9f7f"], light: ["#9c4f4f", "#476b47"] }],
  ["rosepine", { dark: ["#ebbcba", "#9ccfd8"], light: ["#b4637a", "#286983"] }],
])

const swatchCache = new WeakMap<DesktopTheme, Partial<Record<ResolvedMode, ThemeSwatchColors>>>()

function normalizeHex(value: string | undefined): HexColor | undefined {
  if (!value) return undefined

  const trimmed = value.trim()

  if (/^#[0-9a-fA-F]{6,8}$/.test(trimmed)) return `#${trimmed.slice(1, 7).toLowerCase()}`

  if (/^#[0-9a-fA-F]{3,4}$/.test(trimmed)) {
    const r = trimmed[1].toLowerCase()
    const g = trimmed[2].toLowerCase()
    const b = trimmed[3].toLowerCase()

    return `#${r}${r}${g}${g}${b}${b}`
  }

  return undefined
}

function resolveTokenHex(tokens: ResolvedV2Theme, key: string, fallback: HexColor): HexColor {
  let current = tokens[key]

  for (let i = 0; i < 6 && current?.startsWith("var(--"); i++) {
    current = tokens[current.slice(6, -1)]
  }

  return normalizeHex(current) ?? fallback
}

function ensureSwatchContrast(color: HexColor, background: HexColor): HexColor {
  if (contrastRatio(color, background) >= MIN_SWATCH_CONTRAST) return color

  const base = hexToOklch(color)
  const goLighter = hexToOklch(background).l < 0.55

  let lo = goLighter ? base.l : 0
  let hi = goLighter ? 1 : base.l

  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2
    const passes = contrastRatio(oklchToHex({ l: mid, c: base.c, h: base.h }), background) >= MIN_SWATCH_CONTRAST

    if (goLighter) {
      hi = passes ? mid : hi
      lo = passes ? lo : mid

      continue
    }

    lo = passes ? mid : lo
    hi = passes ? hi : mid
  }

  const nudged = oklchToHex({ l: goLighter ? hi : lo, c: base.c, h: base.h })

  if (contrastRatio(nudged, background) >= MIN_SWATCH_CONTRAST) return nudged

  return goLighter ? "#ffffff" : "#000000"
}

function computeThemeSwatch(theme: DesktopTheme, mode: ResolvedMode): ThemeSwatchColors {
  const isDark = mode === "dark"
  const variant = isDark ? theme.dark : theme.light
  const tokens = resolveThemeVariantV2(variant, isDark)

  const sidebar = resolveTokenHex(
    tokens,
    isDark ? "v2-background-bg-base" : "v2-grey-200",
    isDark ? "#161616" : "#f2f2f2",
  )

  const stage = resolveTokenHex(
    tokens,
    isDark ? "v2-background-bg-layer-01" : "v2-background-bg-base",
    isDark ? "#242424" : "#ffffff",
  )

  const surface = resolveTokenHex(
    tokens,
    isDark ? "v2-background-bg-layer-02" : "v2-grey-300",
    isDark ? "#2e2e2e" : "#eeeeee",
  )

  const bgAccent = resolveTokenHex(tokens, "v2-background-bg-accent", isDark ? "#3b5cf6" : "#034cff")
  const override = SIGNATURE_OVERRIDES.get(theme.id)?.[mode]
  const palette = variant.palette ?? variant.seeds
  const paletteAccent = "accent" in palette ? palette.accent : undefined

  const rawPrimary = override
    ? override[0]
    : (normalizeHex(palette.primary) ?? normalizeHex(palette.interactive) ?? bgAccent)

  const rawAccent = override
    ? override[1]
    : ([paletteAccent, palette.info, palette.error, palette.warning, palette.success]
        .map((candidate) => normalizeHex(candidate))
        .find((candidate): candidate is HexColor => candidate !== undefined && candidate !== rawPrimary) ?? rawPrimary)

  const primary = theme.id === "oc-2" ? rawPrimary : ensureSwatchContrast(rawPrimary, stage)
  const accent = theme.id === "oc-2" ? rawAccent : ensureSwatchContrast(rawAccent, stage)

  return { sidebar, stage, surface, primary, accent }
}

export function resolveThemeSwatch(theme: DesktopTheme, mode: ResolvedMode): ThemeSwatchColors {
  const cached = swatchCache.get(theme)
  const existing = cached?.[mode]

  if (existing) return existing

  const swatch = computeThemeSwatch(theme, mode)
  const entry = cached ?? {}
  entry[mode] = swatch
  swatchCache.set(theme, entry)

  return swatch
}

export const BUNDLED_THEME_SWATCHES = {
  dax: {
    dark: { sidebar: "#171616", stage: "#242423", surface: "#302f2e", primary: "#cf3b37", accent: "#77becf" },
    light: { sidebar: "#e6e2dd", stage: "#f5f2ee", surface: "#dedad5", primary: "#bc2526", accent: "#256d85" },
  },
  "oc-2": {
    dark: { sidebar: "#161616", stage: "#242424", surface: "#2e2e2e", primary: "#e4e5e9", accent: "#3b5cf6" },
    light: { sidebar: "#f2f2f2", stage: "#ffffff", surface: "#eeeeee", primary: "#034cff", accent: "#171717" },
  },
} as const satisfies Readonly<Record<string, { readonly dark: ThemeSwatchColors; readonly light: ThemeSwatchColors }>>

const bundledSwatchMap = new Map<string, { readonly dark: ThemeSwatchColors; readonly light: ThemeSwatchColors }>(
  Object.entries(BUNDLED_THEME_SWATCHES),
)

export function getBundledThemeSwatch(id: string, mode: ResolvedMode): ThemeSwatchColors | undefined {
  return bundledSwatchMap.get(id)?.[mode]
}

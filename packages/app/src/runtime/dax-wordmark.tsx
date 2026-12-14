import { For } from "solid-js"

// Each cell is three wordmark units. Stems and counter shadows also make up the new-session pin board.
const glyphs = [
  [
    "33333333..",
    "333333333.",
    "33......33",
    "33......33",
    "3311111133",
    "3311111133",
    "3311111133",
    "3311111133",
    "333333333.",
    "33333333..",
  ],
  [
    "..333333..",
    ".33333333.",
    "33......33",
    "33......33",
    "3311111133",
    "3333333333",
    "3333333333",
    "33......33",
    "33......33",
    "33......33",
  ],
  [
    "33......33",
    "333....333",
    ".333..333.",
    "..333333..",
    "...3333...",
    "...3333...",
    "..333333..",
    ".333..333.",
    "333....333",
    "33......33",
  ],
]

const start = 22

const top = 2

const advance = 12

export const daxPinGrid = [
  "",
  "",
  ...glyphs[0].map((_, row) => ".".repeat(start) + glyphs.map((glyph) => glyph[row]).join("..")),
]

export const daxLetters = glyphs.map((glyph, index) => {
  const column = start + advance * index

  const path = (cell: string) =>
    glyph
      .flatMap((row, y) =>
        [...row].flatMap((value, x) => (value === cell ? [`M${(column + x) * 3} ${(top + y) * 3}h3v3h-3z`] : [])),
      )
      .join("")

  return { cx: (column + 5) * 3, stem: path("3"), weak: path("1") }
})

export function DaxWordmark(props: { class?: string; compact?: boolean }) {
  return (
    <svg viewBox={props.compact ? "66 6 102 30" : "0 0 234 42"} class={props.class} aria-hidden="true">
      <For each={daxLetters}>
        {(letter) => (
          <g fill="currentColor">
            <path d={letter.weak} opacity="0.24" />
            <path d={letter.stem} />
          </g>
        )}
      </For>
    </svg>
  )
}

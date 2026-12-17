import { For } from "solid-js"

// Each cell is three units of upstream's 234×42 logo viewBox, so the mark fits boxes sized for that logo.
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

const letters = glyphs.map((glyph, index) => {
  const path = (cell: string) =>
    glyph
      .flatMap((row, y) =>
        [...row].flatMap((value, x) => (value === cell ? [`M${(22 + 12 * index + x) * 3} ${(2 + y) * 3}h3v3h-3z`] : [])),
      )
      .join("")

  return { stem: path("3"), weak: path("1") }
})

export function DaxWordmark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 234 42" fill="currentColor" class={props.class} aria-hidden="true">
      <For each={letters}>
        {(letter) => (
          <>
            <path d={letter.weak} opacity="0.24" />
            <path d={letter.stem} />
          </>
        )}
      </For>
    </svg>
  )
}

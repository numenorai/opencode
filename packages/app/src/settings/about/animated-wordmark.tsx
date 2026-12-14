import { daxLetters } from "@/runtime/dax-wordmark"
import { createEffect, Index, on, onCleanup } from "solid-js"
import { createStore } from "solid-js/store"
import { prefersReducedMotion } from "@opencode/ui/motion"

const target = daxLetters.map((_, index) => index)

export function AnimatedWordmark(props: { active: boolean }) {
  const [state, setState] = createStore({ letters: [...target] })
  const timers = new Set<ReturnType<typeof setTimeout>>()

  createEffect(
    on(
      () => props.active,
      (active) => {
        timers.forEach(clearTimeout)
        timers.clear()

        if (!active || prefersReducedMotion()) {
          setState("letters", [...target])

          return
        }

        const starts = target.map(() => Math.floor(Math.random() * target.length))
        const settles = target.map(() => 6 + Math.floor(Math.random() * 8))
        const last = Math.max(...settles)
        setState("letters", starts)

        Array.from({ length: last }, (_, index) => index + 1).forEach((tick) => {
          const timer = setTimeout(() => {
            setState(
              "letters",
              target.map((letter, index) =>
                tick >= settles[index] ? letter : Math.floor(Math.random() * target.length),
              ),
            )
            timers.delete(timer)
          }, tick * 75)

          timers.add(timer)
        })
      },
    ),
  )

  onCleanup(() => timers.forEach(clearTimeout))

  return (
    <svg class="settings-about-wordmark" viewBox="66 6 102 30" aria-hidden="true">
      <Index each={state.letters}>
        {(letter, index) => (
          <g transform={`translate(${daxLetters[index].cx - daxLetters[letter()].cx})`}>
            <path class="settings-about-letter-shadow" d={daxLetters[letter()].weak} />
            <path d={daxLetters[letter()].stem} />
          </g>
        )}
      </Index>
    </svg>
  )
}

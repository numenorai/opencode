import { DaxWordmark } from "@opencode/app/dax-wordmark"
import type { Platform } from "@opencode/app/desktop"
import { onCleanup, onMount } from "solid-js"

export function LoadingSplash(props: {
  deep: boolean
  firstLaunch: boolean
  platform: Platform
  drawingPaused: boolean
  onDrawStart: () => void
  onDrawEnd: () => void
}) {
  onMount(() => {
    if (!props.drawingPaused) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const start = () => {
      if (document.visibilityState !== "visible" || !document.hasFocus()) return
      props.onDrawStart()

      if (motion.matches) props.onDrawEnd()
    }

    window.addEventListener("focus", start)
    document.addEventListener("visibilitychange", start)
    motion.addEventListener("change", start)
    start()
    onCleanup(() => {
      window.removeEventListener("focus", start)
      document.removeEventListener("visibilitychange", start)
      motion.removeEventListener("change", start)
    })
  })

  const titlebarHeight = () => {
    const zoom = props.platform.webviewZoom?.() ?? 1

    if (props.platform.os === "macos") return `max(36px, ${36 / zoom}px)`

    if (props.platform.os === "windows")
      return `max(36px, env(titlebar-area-height, ${44 / Math.min(Math.max(zoom, 0.25), 1)}px))`

    return "36px"
  }

  return (
    <div
      data-component={props.firstLaunch ? "first-launch-splash" : "startup-splash"}
      data-drawing={props.drawingPaused ? "pending" : "running"}
      aria-hidden="true"
      class="h-dvh w-screen"
      classList={{
        "bg-v2-background-bg-deep": !props.firstLaunch && props.deep,
        "bg-v2-background-bg-base": props.firstLaunch || !props.deep,
      }}
      style={{
        // Match the default session's titlebar, panel insets, and wordmark position.
        "padding-block-start": `calc(${titlebarHeight()} + ${props.platform.os === "windows" ? 1 : 8}px)`,
        "padding-block-end": "8px",
        "padding-inline": "32px",
      }}
      onAnimationEnd={(event) => {
        if (props.firstLaunch && event.animationName === "numenor-squiggle-reveal") props.onDrawEnd()
      }}
    >
      <div class="relative size-full">
        <div class="absolute inset-x-0 top-[25.375%]">
          <div class="mx-auto w-full max-w-[720px]">
            <DaxWordmark animate class="mx-auto block h-auto w-4/5 text-v2-text-text-base" />
          </div>
        </div>
      </div>
    </div>
  )
}

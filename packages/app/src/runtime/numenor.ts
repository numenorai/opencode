// The app supplies the default. Standalone Lab fixtures use the full UI unless explicitly overridden.
export const simplifiedUI = (import.meta.env.VITE_NUMENOR_UI ?? import.meta.env.NUMENOR_DEFAULT_UI) === "simple"

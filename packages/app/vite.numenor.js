import { existsSync } from "node:fs"
import { fileURLToPath } from "url"

export function numenorClientAlias() {
  const name = process.env.VITE_NUMENOR_CLIENT
  if (!name) return {}

  const file = fileURLToPath(new URL(`./src/runtime/numenor-clients/${name}.ts`, import.meta.url))
  if (!existsSync(file)) throw new Error(`VITE_NUMENOR_CLIENT is "${name}", but there is no client file at ${file}`)

  return { "@/runtime/numenor-client": file }
}

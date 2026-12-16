import type { FileEditor } from "@opencode/plugin/gui/file"
import { getFilename } from "@opencode/util/path"

export function editorFor(path: string, editors: readonly FileEditor[]) {
  const name = getFilename(path)
  const dot = name.lastIndexOf(".")

  if (dot <= 0 || dot === name.length - 1) return

  const suffix = name.slice(dot).toLowerCase()
  const editor = editors.find((item) => item.extensions.some((ext) => ext.toLowerCase() === suffix))

  if (editor) return { editor, title: editor.hideExtension ? name.slice(0, dot) : name }
}

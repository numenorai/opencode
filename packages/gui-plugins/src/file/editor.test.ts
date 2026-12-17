import { expect, test } from "bun:test"
import { editorFor } from "@opencode/plugin/gui/builtin"

test("only the final file extension selects an editor, in registration order, without changing the path", () => {
  const first = { extensions: [".Pls"], View: () => null }
  const second = { extensions: [".pls", ".board"], View: () => null }
  const editors = [first, second]

  expect(editorFor("plans/May.v2.PLS", editors)).toEqual({ editor: first })
  expect(editorFor("plan.board", editors)).toEqual({ editor: second })

  for (const path of ["folder.pls/file", "test.pls.txt", "testpls", ".pls", "normal.txt", "/tmp/file.pls", "C:/file.pls", "skill://a/file.pls"])
    expect(editorFor(path, editors)).toBeUndefined()
})

import { expect, test } from "bun:test"
import { editorFor } from "./editor"

test("only the final file extension selects an editor, in registration order, without changing the path", () => {
  const first = { extensions: [".Pls"], hideExtension: true, View: () => null }
  const second = { extensions: [".pls", ".board"], View: () => null }
  const editors = [first, second]

  expect(editorFor("plans/May.v2.PLS", editors)).toEqual({ editor: first, title: "May.v2" })
  expect(editorFor("plan.board", editors)).toEqual({ editor: second, title: "plan.board" })

  for (const path of ["folder.pls/file", "test.pls.txt", "testpls", ".pls", "normal.txt"])
    expect(editorFor(path, editors)).toBeUndefined()
})

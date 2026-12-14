import { expect, test } from "bun:test"
import { fileContentFromBytes } from "./artifact"

test("a workbook's Prolog text decodes, and its zip package keeps its bytes", () => {
  expect(fileContentFromBytes("plan.pls", new TextEncoder().encode("pls_sheet(plan, [])."))).toEqual({
    type: "text",
    content: "pls_sheet(plan, []).",
    mimeType: "application/vnd.numenor.pls",
  })

  const zip = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00])
  expect(fileContentFromBytes("plan.pls", zip)).toEqual({
    type: "binary",
    content: "",
    bytes: zip,
    mimeType: "application/vnd.numenor.pls",
  })
})

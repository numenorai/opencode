import { expect, test } from "bun:test"
import type { FileContent } from "@opencode/plugin/gui"
import { createArtifactViewerState, fixedArtifactMode, selectArtifactStageKind } from "./artifact-view-machine"

const mimeType = "application/vnd.numenor.pls"

test("a workbook's text toggles between its viewer and its source", () => {
  const content: FileContent = { type: "text", content: "pls_sheet(plan, []).", mimeType }

  expect(fixedArtifactMode("plan.pls", content)).toBeUndefined()
  expect(selectArtifactStageKind(createArtifactViewerState(content), "plan.pls", content)).toBe("pls")
})

test("a workbook's zip package has no source to show", () => {
  const content: FileContent = {
    type: "binary",
    content: "",
    bytes: new Uint8Array([0x50, 0x4b, 0x03, 0x04]),
    mimeType,
  }

  expect(fixedArtifactMode("plan.pls", content)).toBe("preview")
  expect(selectArtifactStageKind(createArtifactViewerState(content), "plan.pls", content)).toBe("pls")
})

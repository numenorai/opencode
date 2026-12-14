import { expect, test } from "bun:test"
import { artifactKind, artifactMime } from "./artifact.js"

test("a Prolog spreadsheet has its own kind, and other Prolog files stay text", () => {
  expect(artifactKind("boards/Plan.PLS")).toBe("pls")
  expect(artifactMime("plan.pls")).toBe("application/vnd.numenor.pls")
  expect(artifactKind("rules.pl")).toBe("text")
  expect(artifactKind("map.plst")).toBe("text")
})

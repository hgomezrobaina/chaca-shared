import { describe, expect, it } from "vitest"
import { ContentWalker } from "@chacajs/content-model"
import { DOCS } from "../../constants/docs"
import { FAKE_DOC_CONTEXT } from "../../testing/doc-fixtures"

describe("page texts", () => {
  it("never leave both languages empty in a Text node", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        const walker = new ContentWalker()
        walker.walkBlocks(page.content(FAKE_DOC_CONTEXT).blocks)

        for (const text of walker.texts) {
          const empty = text.value.en === "" && text.value.es === ""

          expect(empty, `${page.url} tiene un Text vacío en los dos idiomas`).toBe(false)
        }
      }
    }
  })
})

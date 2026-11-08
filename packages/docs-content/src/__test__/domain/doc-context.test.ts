import { describe, expect, it } from "vitest"
import { CodeTabs } from "@chacajs/content-model"
import { DocContext } from "../../core/base/doc-context"
import { MODULE_VALUE } from "../../core/pages/api/module-value"
import { ApiUrlBuilder } from "../../helpers/api-url-builder"
import { DOCS } from "../../constants/docs"
import { buildDocContext, FAKE_CONTACT_US } from "../../testing/doc-builders"

function exampleCode(context: DocContext): string {
  const tabs = MODULE_VALUE.content(context).blocks.filter((block) => {
    return block instanceof CodeTabs
  })

  return JSON.stringify(tabs)
}

describe("DocContext", () => {
  it("puts the api base of the context inside the code examples", () => {
    expect(DOCS.length).toBeGreaterThan(0)

    expect(exampleCode(buildDocContext())).toContain(
      "https://api.test/api/v1/module/internet/email",
    )
  })

  it("changes those examples when the base changes, with no environment involved", () => {
    const other = new DocContext({
      urls: new ApiUrlBuilder({ base: "https://other.test/" }),
      contactUs: FAKE_CONTACT_US,
    })
    const code = exampleCode(other)

    expect(code).toContain("https://other.test/api/v1/module/internet/email")
    expect(code).not.toContain("https://api.test/")
  })
})

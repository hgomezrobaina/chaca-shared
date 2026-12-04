import { describe, expect, it } from "vitest"
import { ApiUrlBuilder } from "../../helpers/api-url-builder"

describe("ApiUrlBuilder", () => {
  it.each([
    ["http://localhost:8110", "http://localhost:8110/api/v1/schema/10"],
    ["http://localhost:8110/", "http://localhost:8110/api/v1/schema/10"],
    ["https://api.test//", "https://api.test/api/v1/schema/10"],
  ])("joins the base %s and the route with one slash", (base, expected) => {
    const urls = new ApiUrlBuilder({ base: base })

    const url = urls.build("schema/10")

    expect(url).toBe(expected)
  })

  it("does not double the slash when the route starts with one", () => {
    const urls = new ApiUrlBuilder({ base: "https://api.test/" })

    const url = urls.build("/module/internet/email")

    expect(url).toBe("https://api.test/api/v1/module/internet/email")
  })
})

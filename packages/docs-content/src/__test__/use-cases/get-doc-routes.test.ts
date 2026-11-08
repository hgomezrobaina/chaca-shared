import { describe, expect, it } from "vitest"
import { DOCS } from "../../constants/docs"
import { GetDocRoutes } from "../../use-cases/get-doc-routes"
import { EXPECTED_DOC_ROUTES } from "../doubles/expected-doc-routes"

describe("GetDocRoutes", () => {
  it("lists the 53 documentation routes the sitemap publishes, in order", () => {
    const useCase = new GetDocRoutes()

    expect(useCase.execute({ sections: DOCS })).toEqual(EXPECTED_DOC_ROUTES.flat())
  })

  it("returns nothing for no sections", () => {
    const useCase = new GetDocRoutes()

    expect(useCase.execute({ sections: [] })).toEqual([])
  })
})

import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import {
  PERIODIC_TABLE_ELEMENT_CODE,
  PERIODIC_TABLE_ELEMENT_PARAMS,
} from "./science/domain/periodic-table-element"
import { UNIT_CODE, UNIT_PARAMS } from "./science/domain/unit"

export const PERIODIC_TABLE_ELEMENT = new Heading({
  level: HeadingLevel.Two,
  id: "periodic_table_element",
  title: { en: "periodicTableElement", es: "periodicTableElement" },
  code: true,
})

export const UNIT = new Heading({
  level: HeadingLevel.Two,
  id: "unit",
  title: { en: "unit", es: "unit" },
  code: true,
})

export class SciencePage extends ModulePage {
  constructor() {
    super({ slug: "science", apiId: "science", title: { en: "Science", es: "Science" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({
        heading: PERIODIC_TABLE_ELEMENT,
        code: PERIODIC_TABLE_ELEMENT_CODE,
        params: PERIODIC_TABLE_ELEMENT_PARAMS,
      }),
      ...this.method({ heading: UNIT, code: UNIT_CODE, params: UNIT_PARAMS }),
    ])
  }
}

export const SCIENCE = new SciencePage()

import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { CALL_DURATION_CODE, CALL_DURATION_PARAMS } from "./phone/domain/call-duration"
import { NUMBER_CODE } from "./phone/domain/number"
import { PREFIX_CODE } from "./phone/domain/prefix"
import { NUMBER_PARAMS } from "./phone/domain/number-params"

export const NUMBER = new Heading({
  level: HeadingLevel.Two,
  id: "number",
  title: { en: "number", es: "number" },
  code: true,
})

export const PREFIX = new Heading({
  level: HeadingLevel.Two,
  id: "prefix",
  title: { en: "prefix", es: "prefix" },
  code: true,
})

export const CALL_DURATION = new Heading({
  level: HeadingLevel.Two,
  id: "call_duration",
  title: { en: "callDuration", es: "callDuration" },
  code: true,
})

export class PhonePage extends ModulePage {
  constructor() {
    super({ slug: "phone", apiId: "phone", title: { en: "Phone", es: "Phone" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: NUMBER, code: NUMBER_CODE, params: NUMBER_PARAMS }),
      ...this.method({ heading: PREFIX, code: PREFIX_CODE, params: [] }),
      ...this.method({
        heading: CALL_DURATION,
        code: CALL_DURATION_CODE,
        params: CALL_DURATION_PARAMS,
      }),
    ])
  }
}

export const PHONE = new PhonePage()

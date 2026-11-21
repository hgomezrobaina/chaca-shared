import { DocContent, Heading, HeadingLevel } from "../../../../content-model"
import { ModulePage } from "./module-page"
import { FIRST_NAME_CODE } from "./person/domain/first-name"
import { FULL_NAME_CODE } from "./person/domain/full-name"
import { GENDER_CODE } from "./person/domain/gender"
import { JOB_AREA_CODE } from "./person/domain/job-area"
import { JOB_LEVEL_CODE } from "./person/domain/job-level"
import { LANGUAGE_CODE } from "./person/domain/language"
import { LAST_NAME_CODE } from "./person/domain/last-name"
import { PREFIX_CODE } from "./person/domain/prefix"
import { SEX_CODE } from "./person/domain/sex"
import { ZODIAC_SIGN_CODE } from "./person/domain/zodiac-sign"

export const FIRST_NAME = new Heading({
  level: HeadingLevel.Two,
  id: "first_name",
  title: { en: "firstName", es: "firstName" },
  code: true,
})

export const FULL_NAME = new Heading({
  level: HeadingLevel.Two,
  id: "full_name",
  title: { en: "fullName", es: "fullName" },
  code: true,
})

export const GENDER = new Heading({
  level: HeadingLevel.Two,
  id: "gender",
  title: { en: "gender", es: "gender" },
  code: true,
})

export const JOB_AREA = new Heading({
  level: HeadingLevel.Two,
  id: "job_area",
  title: { en: "jobArea", es: "jobArea" },
  code: true,
})

export const JOB_LEVEL = new Heading({
  level: HeadingLevel.Two,
  id: "job_level",
  title: { en: "jobLevel", es: "jobLevel" },
  code: true,
})

export const LANGUAGE = new Heading({
  level: HeadingLevel.Two,
  id: "language",
  title: { en: "language", es: "language" },
  code: true,
})

export const LAST_NAME = new Heading({
  level: HeadingLevel.Two,
  id: "last_name",
  title: { en: "lastName", es: "lastName" },
  code: true,
})

export const PREFIX = new Heading({
  level: HeadingLevel.Two,
  id: "prefix",
  title: { en: "prefix", es: "prefix" },
  code: true,
})

export const SEX = new Heading({
  level: HeadingLevel.Two,
  id: "sex",
  title: { en: "sex", es: "sex" },
  code: true,
})

export const ZODIAC_SIGN = new Heading({
  level: HeadingLevel.Two,
  id: "zodiac_sign",
  title: { en: "zodiacSign", es: "zodiacSign" },
  code: true,
})

export class PersonPage extends ModulePage {
  constructor() {
    super({ slug: "person", apiId: "person", title: { en: "Person", es: "Person" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({
        heading: FIRST_NAME,
        code: FIRST_NAME_CODE,
      }),
      ...this.method({
        heading: FULL_NAME,
        code: FULL_NAME_CODE,
      }),
      ...this.method({ heading: GENDER, code: GENDER_CODE }),
      ...this.method({ heading: JOB_AREA, code: JOB_AREA_CODE }),
      ...this.method({ heading: JOB_LEVEL, code: JOB_LEVEL_CODE }),
      ...this.method({ heading: LANGUAGE, code: LANGUAGE_CODE }),
      ...this.method({
        heading: LAST_NAME,
        code: LAST_NAME_CODE,
      }),
      ...this.method({
        heading: PREFIX,
        code: PREFIX_CODE,
      }),
      ...this.method({ heading: SEX, code: SEX_CODE }),
      ...this.method({ heading: ZODIAC_SIGN, code: ZODIAC_SIGN_CODE }),
    ])
  }
}

export const PERSON = new PersonPage()

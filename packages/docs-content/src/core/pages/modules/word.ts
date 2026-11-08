import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { ADJECTIVE_CODE } from "./word/domain/adjective"
import { ADVERB_CODE } from "./word/domain/adverb"
import { CONJUCTION_CODE } from "./word/domain/conjuction"
import { INTERJECTION_CODE } from "./word/domain/interjection"
import { NOUN_CODE } from "./word/domain/noun"
import { COMMON_PARAMS } from "./word/domain/params"
import { PREPOSITION_CODE } from "./word/domain/preposition"
import { VERB_CODE } from "./word/domain/verb"

export const ADJECTIVE = new Heading({
  level: HeadingLevel.Two,
  id: "adjective",
  title: { en: "adjective", es: "adjective" },
  code: true,
})

export const ADVERB = new Heading({
  level: HeadingLevel.Two,
  id: "adverb",
  title: { en: "adverb", es: "adverb" },
  code: true,
})

export const CONJUCTION = new Heading({
  level: HeadingLevel.Two,
  id: "conjuction",
  title: { en: "conjuction", es: "conjuction" },
  code: true,
})

export const NOUN = new Heading({
  level: HeadingLevel.Two,
  id: "noun",
  title: { en: "noun", es: "noun" },
  code: true,
})

export const VERB = new Heading({
  level: HeadingLevel.Two,
  id: "verb",
  title: { en: "verb", es: "verb" },
  code: true,
})

export const INTERJECTION = new Heading({
  level: HeadingLevel.Two,
  id: "interjection",
  title: { en: "interjection", es: "interjection" },
  code: true,
})

export const PREPOSITION = new Heading({
  level: HeadingLevel.Two,
  id: "preposition",
  title: { en: "preposition", es: "preposition" },
  code: true,
})

export class WordPage extends ModulePage {
  constructor() {
    super({ slug: "word", apiId: "word", title: { en: "Word", es: "Word" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: ADJECTIVE, code: ADJECTIVE_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: ADVERB, code: ADVERB_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: CONJUCTION, code: CONJUCTION_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: NOUN, code: NOUN_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: VERB, code: VERB_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: INTERJECTION, code: INTERJECTION_CODE, params: COMMON_PARAMS }),
      ...this.method({ heading: PREPOSITION, code: PREPOSITION_CODE, params: COMMON_PARAMS }),
    ])
  }
}

export const WORD = new WordPage()

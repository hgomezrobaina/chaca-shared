import { DocContent, Heading, HeadingLevel } from "../../../../content-model"
import { ModulePage } from "./module-page"
import { PARAGRAPH_CODE } from "./lorem/domain/paragraph"
import { PARAGRAPHS_CODE } from "./lorem/domain/paragraphs"
import { SENTENCE_CODE } from "./lorem/domain/sentence"
import { SENTENCES_CODE } from "./lorem/domain/sentences"
import { SLUG_CODE } from "./lorem/domain/slug"
import { WORD_CODE } from "./lorem/domain/word"
import { WORDS_CODE } from "./lorem/domain/words"

export const SLUG = new Heading({
  level: HeadingLevel.Two,
  id: "slug",
  title: { en: "slug", es: "slug" },
  code: true,
})

export const PARAGRAPHS = new Heading({
  level: HeadingLevel.Two,
  id: "paragraphs",
  title: { en: "paragraphs", es: "paragraphs" },
  code: true,
})

export const SENTENCES = new Heading({
  level: HeadingLevel.Two,
  id: "sentences",
  title: { en: "sentences", es: "sentences" },
  code: true,
})

export const WORDS = new Heading({
  level: HeadingLevel.Two,
  id: "words",
  title: { en: "words", es: "words" },
  code: true,
})

export const PARAGRAPH = new Heading({
  level: HeadingLevel.Two,
  id: "paragraph",
  title: { en: "paragraph", es: "paragraph" },
  code: true,
})

export const SENTENCE = new Heading({
  level: HeadingLevel.Two,
  id: "sentence",
  title: { en: "sentence", es: "sentence" },
  code: true,
})

export const WORD = new Heading({
  level: HeadingLevel.Two,
  id: "word",
  title: { en: "word", es: "word" },
  code: true,
})

export class LoremPage extends ModulePage {
  constructor() {
    super({ slug: "lorem", apiId: "lorem", title: { en: "Lorem", es: "Lorem" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({
        heading: SLUG,
        code: SLUG_CODE,
      }),
      ...this.method({
        heading: PARAGRAPHS,
        code: PARAGRAPHS_CODE,
      }),
      ...this.method({
        heading: SENTENCES,
        code: SENTENCES_CODE,
      }),
      ...this.method({
        heading: WORDS,
        code: WORDS_CODE,
      }),
      ...this.method({
        heading: PARAGRAPH,
        code: PARAGRAPH_CODE,
      }),
      ...this.method({
        heading: SENTENCE,
        code: SENTENCE_CODE,
      }),
      ...this.method({ heading: WORD, code: WORD_CODE }),
    ])
  }
}

export const LOREM = new LoremPage()

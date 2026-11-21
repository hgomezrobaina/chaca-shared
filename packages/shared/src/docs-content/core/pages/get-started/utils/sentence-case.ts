import {
  ExternalUrl,
  Heading,
  HeadingLevel,
  Paragraph,
  Param,
  Text,
} from "../../../../../content-model"
import { TEXT_PARAM } from "./text-param"
import { UtilMethodBuilder } from "./util-method-builder"

export const SENTENCE_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "sentence-case",
  title: { es: "sentenceCase", en: "sentenceCase" },
  code: true,
})

const REFERENCE_URL = `https://www.k-state.edu/grad/academics/etdr/write/sentence-case.html`

const code = `
chaca.utils.sentenceCase('Hello World') // 'Hello world'
chaca.utils.sentenceCase('hiFriend') // 'Hi friend'
`

const params: Param[] = [TEXT_PARAM]

export const SENTENCE_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: SENTENCE_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "Sentence case", en: "Sentence case" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

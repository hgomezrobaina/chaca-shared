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

export const CAPITAL_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "capital-case",
  title: { es: "capitalCase", en: "capitalCase" },
  code: true,
})

const REFERENCE_URL = `https://www.law.cornell.edu/wex/capital_case`

const code = `
chaca.utils.capitalCase('Hello World') // 'Hello World'
chaca.utils.capitalCase('hiFriend') // 'Hi Friend'
`

const params: Param[] = [TEXT_PARAM]

export const CAPITAL_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: CAPITAL_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "Capital Case", en: "Capital Case" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

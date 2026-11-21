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

export const CAMEL_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "camel-case",
  title: { es: "camelCase", en: "camelCase" },
  code: true,
})

const REFERENCE_URL = `https://en.wikipedia.org/wiki/Camel_case`

const code = `
chaca.utils.camelCase('Hello World') // 'helloWorld'
chaca.utils.camelCase('hiFriend') // 'hiFriend'
`

const params: Param[] = [TEXT_PARAM]

export const CAMEL_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: CAMEL_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "camelCase", en: "camelCase" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

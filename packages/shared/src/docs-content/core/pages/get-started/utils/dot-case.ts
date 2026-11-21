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

export const DOT_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "dot-case",
  title: { es: "dotCase", en: "dotCase" },
  code: true,
})

const REFERENCE_URL = `https://titlecapitalize.com/text-to-dot-case/`

const code = `
chaca.utils.dotCase('Hello World') // 'hello.world'
chaca.utils.dotCase('hiFriend') // 'hi.friend'
`

const params: Param[] = [TEXT_PARAM]

export const DOT_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: DOT_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "dot.case", en: "dot.case" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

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

export const SNAKE_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "snake-case",
  title: { es: "snakeCase", en: "snakeCase" },
  code: true,
})

const REFERENCE_URL = `https://en.wikipedia.org/wiki/Snake_case`

const code = `
chaca.utils.snakeCase('Hello World') // 'hello_world'
chaca.utils.snakeCase('hiFriend') // 'hi_friend'
`

const params: Param[] = [TEXT_PARAM]

export const SNAKE_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: SNAKE_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "snake_case", en: "snake_case" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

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

export const PASCAL_CASE = new Heading({
  level: HeadingLevel.Two,
  id: "pascal-case",
  title: { es: "pascalCase", en: "pascalCase" },
  code: true,
})

const REFERENCE_URL = `https://www.theserverside.com/definition/Pascal-case`

const code = `
chaca.utils.pascalCase('Hello World') // 'HelloWorld'
chaca.utils.pascalCase('hiFriend') // 'HiFriend'
`

const params: Param[] = [TEXT_PARAM]

export const PASCAL_CASE_BLOCKS = UtilMethodBuilder.build({
  heading: PASCAL_CASE,
  intro: [
    new Paragraph([
      new Text({
        es: "Transforma en cualquier cadena de texto en la sintaxis ",
        en: "Transforms any text string into ",
      }),
      new ExternalUrl({ url: REFERENCE_URL, text: { es: "PascalCase", en: "PascalCase" } }),
      new Text({ es: ".", en: " syntax." }),
    ]),
  ],
  params,
  code,
})

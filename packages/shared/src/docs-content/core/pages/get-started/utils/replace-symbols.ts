import {
  BulletList,
  CommonType,
  Heading,
  HeadingLevel,
  InlineCode,
  ListEntry,
  Paragraph,
  Param,
  Text,
} from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const REPLACE_SYMBOLS = new Heading({
  level: HeadingLevel.Two,
  id: "replace-symbols",
  title: { es: "replaceSymbols", en: "replaceSymbols" },
  code: true,
})

const code = `
chaca.utils.replaceSymbols('#####') // '98441'
chaca.utils.replaceSymbols('?????') // 'ZYRQQ'
chaca.utils.replaceSymbols('***$$') // '4Z3pa'
chaca.utils.replaceSymbols('Your pin is: #?*#?*') // 'Your pin is: 0T85L1'
chaca.utils.replaceSymbols('#####', { banned: ["3", "7", "8"] }) // '91220'
`

const params: Param[] = [
  {
    name: "text",
    description: [new Text({ es: "Cadena de texto a transformar", en: "String to transform" })],
    params: [],
    required: true,
    types: [CommonType.String],
  },
  {
    name: "props",
    required: false,
    description: [
      new Text({
        es: "Configuración para reemplazar los símbolos",
        en: "Configuration for replacing symbols",
      }),
    ],
    params: [
      {
        name: "banned",
        description: [
          new Text({
            es: "Caracteres que no pueden aparecer en la cadena de texto",
            en: "Characters that cannot appear on the string",
          }),
        ],
        params: [],
        required: false,
        default: "[]",
        types: [CommonType.ArrayString],
      },
      {
        name: "symbols",
        description: [
          new Text({
            es: "Objeto con la definición de otros símbolos junto con los valores que pueden sustituirlos en la cadena de texto",
            en: "Object with the definition of other symbols and values that can replace them in the string",
          }),
        ],
        params: [],
        required: false,
        default: "{}",
        types: ["Record<string, string[]>"],
      },
    ],
    types: ["ReplaceSymbolsProps"],
  },
]

export const REPLACE_SYMBOLS_BLOCKS = UtilMethodBuilder.build({
  heading: REPLACE_SYMBOLS,
  intro: [
    new Paragraph([
      new Text({
        es: "En una cadena de texto reemplaza los siguientes símbolos por unos valores específicos:",
        en: "In a text string, replace the following symbols with specific values:",
      }),
    ]),
    new BulletList([
      new ListEntry({
        nodes: [
          new InlineCode("#"),
          new Text({
            es: ": es reemplazado por un número entre 0 - 9.",
            en: ": replaced by a number between 0 - 9.",
          }),
        ],
      }),
      new ListEntry({
        nodes: [
          new InlineCode("?"),
          new Text({
            es: ": es reemplazado por una letra mayúscula entre A - Z.",
            en: ": replaced by an uppercase letter between A - Z.",
          }),
        ],
      }),
      new ListEntry({
        nodes: [
          new InlineCode("$"),
          new Text({
            es: ": es reemplazado por una letra minúscula entre a - z.",
            en: ": replaced by a lowercase letter between a - z.",
          }),
        ],
      }),
      new ListEntry({
        nodes: [
          new InlineCode("*"),
          new Text({
            es: ": es reemplazado por una letra o un número de forma aleatoria.",
            en: ": replaced by either a letter or a number at random.",
          }),
        ],
      }),
    ]),
  ],
  params,
  code,
})

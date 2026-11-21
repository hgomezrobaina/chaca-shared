import {
  CommonType,
  Heading,
  HeadingLevel,
  Paragraph,
  Param,
  Text,
} from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const MULTIPLE = new Heading({
  level: HeadingLevel.Two,
  id: "multiple",
  title: { en: "multiple", es: "multiple" },
  code: true,
})

const code = `
chaca.utils.multiple({ generator: () => modules.person.firstName(), count: 3 }) // [ 'Aniya', 'Norval', 'Dallin' ]
chaca.utils.multiple({ generator: () => modules.person.firstName(), count: 3 }) // [ 'Santos', 'Lavinia', 'Lavinia' ]
chaca.utils.multiple({ generator: (i) => 'element-' + i, count: 3 }) // [ 'element-0', 'element-1', 'element-2' ]
`

const params: Param[] = [
  {
    name: "generator",
    description: [
      new Text({
        es: "Función que genera el valor en cada una de las iteraciones",
        en: "Function that generates the value on each iterations",
      }),
    ],
    params: [],
    required: true,
    types: ["(index: number) => any"],
  },
  {
    name: "count",
    description: [
      new Text({ es: "Cantidad de valores a generar", en: "Count of values to generate" }),
    ],
    params: [],
    required: true,
    types: [CommonType.Number],
  },
]

export const MULTIPLE_BLOCKS = UtilMethodBuilder.build({
  heading: MULTIPLE,
  intro: [
    new Paragraph([
      new Text({
        es: "Genera un arreglo de valores a partir de una función generadora.",
        en: "Generates an array of values from a generator function.",
      }),
    ]),
  ],
  params,
  code,
})

import { Heading, HeadingLevel, Paragraph, Param, Text } from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const ONE_OF_ARRAY = new Heading({
  level: HeadingLevel.Two,
  id: "one-of-array",
  title: { es: "oneOfArray", en: "oneOfArray" },
  code: true,
})

const code = `
chaca.utils.oneOfArray([1, 2, 3, 5, 4]) // 3
chaca.utils.oneOfArray(['Hi!!!', 'Chaca the best!!!', 10]) // 'Chaca the best!!!'
`

const params: Param[] = [
  {
    name: "array",
    description: [
      new Text({
        es: "Arreglo de valores que pueden ser seleccionados",
        en: "Array of values that can be selected",
      }),
    ],
    params: [],
    required: true,
    types: ["Array"],
  },
]

export const ONE_OF_ARRAY_BLOCKS = UtilMethodBuilder.build({
  heading: ONE_OF_ARRAY,
  intro: [
    new Paragraph([
      new Text({
        es: "Elige un valor del arreglo de forma aleatoria y lo devuelve.",
        en: "Selects a random value from the array and returns it.",
      }),
    ]),
  ],
  params,
  code,
})

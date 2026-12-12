import {
  CommonType,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  Paragraph,
  Param,
  Text,
} from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const PICK = new Heading({
  level: HeadingLevel.Two,
  id: "pick",
  title: { en: "pick", es: "pick" },
  code: true,
})

const code = `
chaca.utils.pick({ values: [1, 2, 3, 4, 5], count: 2 }) // [2, 4]
chaca.utils.pick({ values: [1, 2, 3, 4, 5], count: 3 }) // [1, 5, 3]
`

const params: Param[] = [
  {
    name: "values",
    description: [
      new Text({
        es: "Arreglo de valores que pueden ser escogidos",
        en: "Array of values that can be chosen",
      }),
    ],
    params: [],
    required: true,
    types: ["any[]"],
  },
  {
    name: "count",
    description: [
      new Text({ es: "Cantidad de valores a escoger", en: "Count of values to choose" }),
    ],
    params: [],
    required: true,
    types: [CommonType.Number],
  },
]

export const PICK_BLOCKS = UtilMethodBuilder.build({
  heading: PICK,
  intro: [
    new Paragraph([
      new Text({
        es: "Elige una cantidad específica de valores de un arreglo evitando que los valores se repitan en el arreglo resultante.",
        en: "Selects a specific number of values from an array, ensuring that the values do not repeat in the resulting array.",
      }),
    ]),
    new Information({
      type: InformationType.Danger,
      title: { es: "Cantidad de valores a escoger", en: "Number of values to select" },
      blocks: [
        new Paragraph([
          new Text({
            es: "La cantidad de valores a escoger no puede ser mayor a la longitud del arreglo.",
            en: "The number of values to select cannot be greater than the length of the array.",
          }),
        ]),
      ],
    }),
  ],
  params,
  code,
})

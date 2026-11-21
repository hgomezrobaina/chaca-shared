import {
  CommonType,
  Heading,
  HeadingLevel,
  Paragraph,
  Param,
  Text,
} from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const SUM_DATE_RANGE = new Heading({
  level: HeadingLevel.Two,
  id: "sum-date-range",
  title: { es: "sumDateRange", en: "sumDateRange" },
  code: true,
})

const params: Param[] = [
  {
    name: "date",
    description: [new Text({ es: "Fecha de referencia", en: "Reference date" })],
    params: [],
    required: true,
    types: [CommonType.Date],
  },
  {
    name: "range",
    description: [new Text({ es: "Unidad de tiempo", en: "Time unit" })],
    params: [],
    required: true,
    types: [`"years"`, `"seconds"`, `"minutes"`, `"days"`, `"hours"`, `"months"`],
  },
  {
    name: "value",
    description: [new Text({ es: "Cantidad de tiempo a añadir", en: "Amount of time to add" })],
    params: [],
    required: true,
    types: [CommonType.Number],
  },
]

export const SUM_DATE_RANGE_BLOCKS = UtilMethodBuilder.build({
  heading: SUM_DATE_RANGE,
  intro: [
    new Paragraph([
      new Text({
        es: "Suma una cantidad específica de tiempo a una fecha.",
        en: "Adds a specific amount of time to a date.",
      }),
    ]),
  ],
  params,
  code: null,
})

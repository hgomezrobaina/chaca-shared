import {
  BarChart,
  BarChartGroup,
  CHACA_LABEL,
  CHANCE_LABEL,
  DataTable,
  FAKER_LABEL,
  FALSO_LABEL,
  InlineCode,
  SCALE_NOTE,
  TableCell,
  Text,
  buildMeasurementSeries,
  TranslationConfig,
} from "@chacajs/content-model"

interface UniquenessRow {
  key: string
  label: TranslationConfig
  chaca: string
  faker: string
  chance: string
  falso: string
}

/** Porcentaje de valores únicos en 10 000 llamadas, de `tasks.md` §3. Es la dimensión que no
 * depende de la máquina: solo de cuánta variedad tiene el catálogo de cada librería. */
const OPERATIONS: UniquenessRow[] = [
  {
    key: "full-name",
    label: { en: "Full name", es: "Nombre completo" },
    chaca: "99,90 %",
    faker: "99,86 %",
    chance: "97,79 %",
    falso: "98,43 %",
  },
  {
    key: "email",
    label: { en: "Email", es: "Correo" },
    chaca: "98,10 %",
    faker: "99,95 %",
    chance: "100,00 %",
    falso: "100,00 %",
  },
  {
    key: "word",
    label: { en: "Word", es: "Palabra" },
    chaca: "0,62 %",
    faker: "9,99 %",
    chance: "80,06 %",
    falso: "0,69 %",
  },
  {
    key: "country",
    label: { en: "Country", es: "País" },
    chaca: "2,44 %",
    faker: "2,49 %",
    chance: "2,49 %",
    falso: "0,90 %",
  },
]

function toGroup(operation: UniquenessRow): BarChartGroup {
  return new BarChartGroup({
    key: operation.key,
    label: operation.label,
    series: [
      buildMeasurementSeries({ key: "chaca", label: CHACA_LABEL, measurement: operation.chaca }),
      buildMeasurementSeries({ key: "faker", label: FAKER_LABEL, measurement: operation.faker }),
      buildMeasurementSeries({
        key: "chance",
        label: CHANCE_LABEL,
        measurement: operation.chance,
      }),
      buildMeasurementSeries({ key: "falso", label: FALSO_LABEL, measurement: operation.falso }),
    ],
  })
}

function toTableRow(operation: UniquenessRow): TableCell[] {
  return [
    new TableCell([new Text(operation.label)]),
    new TableCell([new InlineCode(operation.chaca)]),
    new TableCell([new InlineCode(operation.faker)]),
    new TableCell([new InlineCode(operation.chance)]),
    new TableCell([new InlineCode(operation.falso)]),
  ]
}

export const UNIQUENESS_CHART_BLOCK = new BarChart({
  key: "uniqueness",
  caption: { en: "Uniqueness over 10,000 calls", es: "Unicidad en 10 000 llamadas" },
  note: SCALE_NOTE,
  groups: OPERATIONS.map((operation) => {
    return toGroup(operation)
  }),
  table: new DataTable({
    headers: [
      { en: "Operation", es: "Operación" },
      { en: "chaca", es: "chaca" },
      { en: "faker", es: "faker" },
      { en: "chance", es: "chance" },
      { en: "falso", es: "falso" },
    ],
    rows: OPERATIONS.map((operation) => {
      return toTableRow(operation)
    }),
  }),
})

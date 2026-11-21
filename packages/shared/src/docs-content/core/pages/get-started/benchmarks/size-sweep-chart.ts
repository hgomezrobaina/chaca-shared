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
} from "../../../../../content-model"

interface SizeRow {
  key: string
  count: number
  chaca: string
  faker: string
  chance: string
  falso: string
}

/** `document-array` a tres tamaños, de `tasks.md` §3. Ningún competidor carece de equivalente aquí:
 * los cuatro generan un arreglo de documentos del mismo schema. */
const SIZES: SizeRow[] = [
  {
    key: "100",
    count: 100,
    chaca: "1,01 ms",
    faker: "794,1 µs",
    chance: "1,20 ms",
    falso: "654,1 µs",
  },
  {
    key: "1000",
    count: 1000,
    chaca: "9,97 ms",
    faker: "8,42 ms",
    chance: "12,58 ms",
    falso: "6,05 ms",
  },
  {
    key: "10000",
    count: 10000,
    chaca: "103,14 ms",
    faker: "83,56 ms",
    chance: "124,57 ms",
    falso: "67,07 ms",
  },
]

function toGroup(size: SizeRow): BarChartGroup {
  return new BarChartGroup({
    key: size.key,
    label: { en: `${size.count} documents`, es: `${size.count} documentos` },
    series: [
      buildMeasurementSeries({ key: "chaca", label: CHACA_LABEL, measurement: size.chaca }),
      buildMeasurementSeries({ key: "faker", label: FAKER_LABEL, measurement: size.faker }),
      buildMeasurementSeries({ key: "chance", label: CHANCE_LABEL, measurement: size.chance }),
      buildMeasurementSeries({ key: "falso", label: FALSO_LABEL, measurement: size.falso }),
    ],
  })
}

function toTableRow(size: SizeRow): TableCell[] {
  return [
    new TableCell([new Text({ en: `${size.count} documents`, es: `${size.count} documentos` })]),
    new TableCell([new InlineCode(size.chaca)]),
    new TableCell([new InlineCode(size.faker)]),
    new TableCell([new InlineCode(size.chance)]),
    new TableCell([new InlineCode(size.falso)]),
  ]
}

export const SIZE_SWEEP_CHART_BLOCK = new BarChart({
  key: "speed-by-size",
  caption: {
    en: "Speed generating several documents",
    es: "Velocidad al generar varios documentos",
  },
  note: SCALE_NOTE,
  groups: SIZES.map((size) => {
    return toGroup(size)
  }),
  table: new DataTable({
    headers: [
      { en: "Documents", es: "Documentos" },
      { en: "chaca", es: "chaca" },
      { en: "faker", es: "faker" },
      { en: "chance", es: "chance" },
      { en: "falso", es: "falso" },
    ],
    rows: SIZES.map((size) => {
      return toTableRow(size)
    }),
  }),
})

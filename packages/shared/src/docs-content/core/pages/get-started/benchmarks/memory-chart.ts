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
} from "../../../../../content-model"

interface LibraryHeap {
  key: string
  label: TranslationConfig
  total: string
  perDocument: string
}

/** Heap al generar 5 000 documentos, de `tasks.md` §3. La cifra comparable es la de por documento:
 * el total depende de cuántos se pidan, el peso por documento no. */
const LIBRARIES: LibraryHeap[] = [
  { key: "chaca", label: CHACA_LABEL, total: "3,03 MB", perDocument: "636 B" },
  { key: "faker", label: FAKER_LABEL, total: "1,53 MB", perDocument: "322 B" },
  { key: "chance", label: CHANCE_LABEL, total: "2,70 MB", perDocument: "567 B" },
  { key: "falso", label: FALSO_LABEL, total: "897,5 KB", perDocument: "184 B" },
]

function toTableRow(library: LibraryHeap): TableCell[] {
  return [
    new TableCell([new Text(library.label)]),
    new TableCell([new InlineCode(library.total)]),
    new TableCell([new InlineCode(library.perDocument)]),
  ]
}

export const MEMORY_CHART_BLOCK = new BarChart({
  key: "memory",
  caption: {
    en: "Heap per document (5,000 documents)",
    es: "Heap por documento (5 000 documentos)",
  },
  note: SCALE_NOTE,
  groups: [
    new BarChartGroup({
      key: "documents",
      label: { en: "5,000 documents", es: "5 000 documentos" },
      series: LIBRARIES.map((library) => {
        return buildMeasurementSeries({
          key: library.key,
          label: library.label,
          measurement: library.perDocument,
        })
      }),
    }),
  ],
  table: new DataTable({
    headers: [
      { en: "Library", es: "Librería" },
      { en: "Total heap", es: "Heap total" },
      { en: "Per document", es: "Por documento" },
    ],
    rows: LIBRARIES.map((library) => {
      return toTableRow(library)
    }),
  }),
})

import {
  DataTable,
  DocBlock,
  InlineCode,
  Paragraph,
  TableCell,
  Text,
} from "../../../../../content-model"

interface FormatRow {
  format: string
  weight: string
  perDocument: string
}

/** Peso de la salida por formato, de `tasks.md` §3. Solo Chaca: seis de los ocho competidores del
 * informe de competidores no exportan nada, y ninguno de los tres medidos aquí tampoco. */
const FORMATS: FormatRow[] = [
  { format: "json", weight: "748,3 KB", perDocument: "153 B" },
  { format: "csv", weight: "362,6 KB", perDocument: "74 B" },
  { format: "yaml", weight: "562,8 KB", perDocument: "115 B" },
  { format: "typescript", weight: "709,4 KB", perDocument: "145 B" },
  { format: "javascript", weight: "709,3 KB", perDocument: "145 B" },
  { format: "java", weight: "920,3 KB", perDocument: "188 B" },
  { format: "python", weight: "714,3 KB", perDocument: "146 B" },
  { format: "postgresql", weight: "464,3 KB", perDocument: "95 B" },
  { format: "mysql", weight: "464,3 KB", perDocument: "95 B" },
  { format: "sqlite", weight: "464,3 KB", perDocument: "95 B" },
]

function toTableRow(row: FormatRow): TableCell[] {
  return [
    new TableCell([new InlineCode(row.format)]),
    new TableCell([new InlineCode(row.weight)]),
    new TableCell([new InlineCode(row.perDocument)]),
  ]
}

export const FORMAT_SIZE_BLOCKS: DocBlock[] = [
  new Paragraph([
    new Text({
      es: "Ningún competidor de los medidos exporta un dataset a un archivo, así que esta tabla es solo de Chaca.",
      en: "None of the libraries measured here export a dataset to a file, so this table is Chaca-only.",
    }),
  ]),
  new DataTable({
    headers: [
      { en: "Format", es: "Formato" },
      { en: "Weight", es: "Peso" },
      { en: "Per document", es: "Por documento" },
    ],
    rows: FORMATS.map((row) => {
      return toTableRow(row)
    }),
  }),
]

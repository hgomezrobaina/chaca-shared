import {
  DataTable,
  DocBlock,
  InlineCode,
  Paragraph,
  TableCell,
  Text,
} from "../../../../../content-model"

/** `relational-dataset`: ninguno de los tres competidores genera datos relacionales, así que no es
 * una victoria de velocidad — es una capacidad que las otras tres no tienen. */
export const RELATIONAL_DATASET_BLOCKS: DocBlock[] = [
  new Paragraph([
    new Text({
      es: "Ninguno de los tres competidores genera datos relacionales (varios schemas enlazados entre sí), así que esta fila no es una victoria de velocidad: es una capacidad que las otras tres librerías no tienen.",
      en: "None of the three competitors generate relational data (several schemas linked to one another), so this row is not a speed win: it's a capability the other three libraries don't have.",
    }),
  ]),
  new DataTable({
    headers: [
      { en: "Library", es: "Librería" },
      { en: "relational-dataset", es: "relational-dataset" },
    ],
    rows: [
      [
        new TableCell([new Text({ en: "chaca", es: "chaca" })]),
        new TableCell([new InlineCode("952,1 µs")]),
      ],
      [
        new TableCell([new Text({ en: "faker", es: "faker" })]),
        new TableCell([new InlineCode("—")]),
      ],
      [
        new TableCell([new Text({ en: "chance", es: "chance" })]),
        new TableCell([new InlineCode("—")]),
      ],
      [
        new TableCell([new Text({ en: "falso", es: "falso" })]),
        new TableCell([new InlineCode("—")]),
      ],
    ],
  }),
]

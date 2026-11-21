import {
  TranslationConfig,
  DataTable,
  InlineCode,
  TableCell,
  Text,
} from "../../../../../content-model"

interface ContextRowProps {
  field: TranslationConfig
  value: string
}

function row({ field, value }: ContextRowProps): TableCell[] {
  return [new TableCell([new Text(field)]), new TableCell([new InlineCode(value)])]
}

/** La ficha de contexto de la corrida que produjo las cifras de la página: `tasks.md` §3. Ninguna
 * cifra de esta tabla ni de los bloques siguientes se escribe de memoria. */
export const CONTEXT_TABLE_BLOCK = new DataTable({
  id: "benchmarks-context",
  headers: [
    { en: "Field", es: "Campo" },
    { en: "Value", es: "Valor" },
  ],
  rows: [
    row({ field: { en: "Chaca", es: "Chaca" }, value: "2.3.1 (commit 888d1d1)" }),
    row({ field: { en: "@faker-js/faker", es: "@faker-js/faker" }, value: "10.6.0" }),
    row({ field: { en: "chance", es: "chance" }, value: "1.1.13" }),
    row({ field: { en: "@ngneat/falso", es: "@ngneat/falso" }, value: "8.0.2" }),
    row({ field: { en: "Node", es: "Node" }, value: "v24.18.0" }),
    row({ field: { en: "CPU", es: "CPU" }, value: "Intel Core i7-1165G7" }),
    row({ field: { en: "Operating system", es: "Sistema operativo" }, value: "Linux" }),
    row({ field: { en: "Date", es: "Fecha" }, value: "2026-11-04" }),
  ],
})

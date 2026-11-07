import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"
import { TableCell } from "./table-cell"

interface DataTableProps {
  headers: TranslationConfig[]
  rows: TableCell[][]
  /** Para localizarla desde una prueba o un enlace, cuando hay más de una tabla en la página. */
  id?: string | null
}

export class DataTable extends DocBlock {
  readonly headers: TranslationConfig[]
  readonly rows: TableCell[][]
  readonly id: string | null

  constructor({ headers, rows, id = null }: DataTableProps) {
    super()
    this.headers = headers
    this.rows = rows
    this.id = id
  }

  headings(): Heading[] {
    return []
  }
}

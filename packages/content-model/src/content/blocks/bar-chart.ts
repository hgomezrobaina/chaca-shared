import { TranslationConfig } from "../../i18n/languages"
import { DataTable } from "./data-table"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"
import { BarChartGroup } from "./bar-chart-group"

interface BarChartProps {
  /** Clave estable del gráfico dentro de la página; va al id `bar-chart-<key>`. */
  key: string
  /** De qué es el gráfico. */
  caption: TranslationConfig
  /** El aviso de que cada grupo lleva su propia escala. */
  note: TranslationConfig
  groups: BarChartGroup[]
  /** La misma cifra en forma de tabla, para quien necesite copiar un valor o leerlo sin el gráfico. */
  table: DataTable
}

export class BarChart extends DocBlock {
  readonly key: string
  readonly caption: TranslationConfig
  readonly note: TranslationConfig
  readonly groups: BarChartGroup[]
  readonly table: DataTable

  constructor({ key, caption, note, groups, table }: BarChartProps) {
    super()
    this.key = key
    this.caption = caption
    this.note = note
    this.groups = groups
    this.table = table
  }

  headings(): Heading[] {
    return []
  }
}

import { TranslationConfig } from "../../i18n/languages"
import { BarChartSeries } from "./bar-chart-series"

interface BarChartGroupProps {
  /** Clave estable del grupo dentro de su gráfico; va al id `bar-chart-group-<key>`. */
  key: string
  label: TranslationConfig
  series: BarChartSeries[]
}

export class BarChartGroup {
  readonly key: string
  readonly label: TranslationConfig
  readonly series: BarChartSeries[]

  constructor({ key, label, series }: BarChartGroupProps) {
    this.key = key
    this.label = label
    this.series = series
  }
}

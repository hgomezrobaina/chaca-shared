import { TranslationConfig } from "../../i18n/languages"

interface BarChartSeriesProps {
  key: string
  label: TranslationConfig
  /** `null` cuando esta librería no tiene equivalente para la operación. */
  value: number | null
  /** El valor ya formateado en los dos idiomas (p. ej. "344,4 µs" / "344.4 µs"). */
  display: TranslationConfig
}

export class BarChartSeries {
  readonly key: string
  readonly label: TranslationConfig
  readonly value: number | null
  readonly display: TranslationConfig

  constructor({ key, label, value, display }: BarChartSeriesProps) {
    this.key = key
    this.label = label
    this.value = value
    this.display = display
  }
}

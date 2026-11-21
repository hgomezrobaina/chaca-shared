import { TranslationConfig } from "../../../i18n/languages"
import { BarChartSeries } from "../bar-chart-series"
import { localizeMeasurement } from "./localize-measurement"
import { NO_EQUIVALENT } from "./no-equivalent"
import { parseMeasurement } from "./parse-measurement"

interface BuildMeasurementSeriesProps {
  key: string
  label: TranslationConfig
  /** La cifra ya escrita como se publica («499 ns», «99,90 %»), o `null` sin equivalente. */
  measurement: string | null
}

export function buildMeasurementSeries({
  key,
  label,
  measurement,
}: BuildMeasurementSeriesProps): BarChartSeries {
  if (measurement === null) {
    return new BarChartSeries({ key, label, value: null, display: NO_EQUIVALENT })
  }

  return new BarChartSeries({
    key,
    label,
    value: parseMeasurement(measurement),
    display: localizeMeasurement(measurement),
  })
}

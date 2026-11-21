import { BarChartGroup } from "../bar-chart-group"
import { TableCell } from "../table-cell"
import { InlineCode } from "../../inline/inline-code"
import { Text } from "../../inline/text"
import { buildMeasurementSeries } from "./build-measurement-series"
import { CHACA_LABEL, CHANCE_LABEL, FAKER_LABEL, FALSO_LABEL } from "./library-labels"
import { OperationRow } from "./published-operations"

/** La misma fila de `OPERATIONS` (`published-operations.ts`), leída tanto por la página de
 * benchmarks como por el post del blog: un grupo de barras y su fila de tabla. */
export function buildOperationGroup(operation: OperationRow): BarChartGroup {
  return new BarChartGroup({
    key: operation.key,
    label: operation.label,
    series: [
      buildMeasurementSeries({ key: "chaca", label: CHACA_LABEL, measurement: operation.chaca }),
      buildMeasurementSeries({ key: "faker", label: FAKER_LABEL, measurement: operation.faker }),
      buildMeasurementSeries({
        key: "chance",
        label: CHANCE_LABEL,
        measurement: operation.chance,
      }),
      buildMeasurementSeries({ key: "falso", label: FALSO_LABEL, measurement: operation.falso }),
    ],
  })
}

export function buildOperationTableRow(operation: OperationRow): TableCell[] {
  return [
    new TableCell([new Text(operation.label)]),
    new TableCell([new InlineCode(operation.chaca ?? "—")]),
    new TableCell([new InlineCode(operation.faker ?? "—")]),
    new TableCell([new InlineCode(operation.chance ?? "—")]),
    new TableCell([new InlineCode(operation.falso ?? "—")]),
  ]
}

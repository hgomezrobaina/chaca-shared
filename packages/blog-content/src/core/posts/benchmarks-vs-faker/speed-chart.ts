import {
  BarChart,
  DataTable,
  OPERATIONS,
  SCALE_NOTE,
  buildOperationGroup,
  buildOperationTableRow,
} from "@chacajs/content-model"

/** La misma comparativa de la página de benchmarks: lee las 17 operaciones de
 * `@chacajs/content-model` y construye su propio `BarChart`, para que el post no dependa de
 * `docs-content`. */
export const SPEED_CHART_BLOCK = new BarChart({
  key: "speed-by-operation",
  caption: { en: "Speed by operation", es: "Velocidad por operación" },
  note: SCALE_NOTE,
  groups: OPERATIONS.map((operation) => {
    return buildOperationGroup(operation)
  }),
  table: new DataTable({
    headers: [
      { en: "Operation", es: "Operación" },
      { en: "chaca", es: "chaca" },
      { en: "faker", es: "faker" },
      { en: "chance", es: "chance" },
      { en: "falso", es: "falso" },
    ],
    rows: OPERATIONS.map((operation) => {
      return buildOperationTableRow(operation)
    }),
  }),
})

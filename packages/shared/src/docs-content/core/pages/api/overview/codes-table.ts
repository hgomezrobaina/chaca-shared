import { DataTable, InlineCode, TableCell, Text } from "../../../../../content-model"

export const CODES_TABLE_BLOCK = new DataTable({
  headers: [
    { es: "Código", en: "Code" },
    { es: "Descripción", en: "Description" },
  ],
  rows: [
    [
      new TableCell([new InlineCode("200")]),
      new TableCell([
        new Text({ es: "Todo funcionó de forma correcta", en: "Everything worked correctly" }),
      ]),
    ],
    [
      new TableCell([new InlineCode("400")]),
      new TableCell([
        new Text({
          es: "La petición fue inaceptable debido a un parámetro faltando o erroneo",
          en: "The request was unacceptable due to a missing or incorrect parameter",
        }),
      ]),
    ],
    [
      new TableCell([new InlineCode("401")]),
      new TableCell([new Text({ es: "Token de acceso inválido", en: "Invalid access token" })]),
    ],
    [
      new TableCell([new InlineCode("403")]),
      new TableCell([
        new Text({
          es: "Permiso requerido para acceder al recurso",
          en: "Permission required to access the resource",
        }),
      ]),
    ],
    [
      new TableCell([new InlineCode("404")]),
      new TableCell([new Text({ es: "Recurso no encontrado", en: "Resource not found" })]),
    ],
    [
      new TableCell([new InlineCode("429")]),
      new TableCell([
        new Text({ es: "Límite de peticiones sobrepasado", en: "Request limit exceeded" }),
      ]),
    ],
    [
      new TableCell([new InlineCode("500")]),
      new TableCell([
        new Text({
          es: "Algún error ocurrió en la ejecución del proceso",
          en: "An error occurred during the execution of the process.",
        }),
      ]),
    ],
  ],
})

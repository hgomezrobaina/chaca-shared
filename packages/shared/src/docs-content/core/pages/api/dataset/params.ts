import { CommonType, PageLink, Param, ParamsTable, Text } from "../../../../../content-model"
import { BODY as SCHEMA_OBJECT_BODY, SCHEMA_OBJECT } from "../schema-object"
import { SCHEMA } from "../../concepts/concepts-section"

const params: Param[] = [
  {
    name: "schema",
    description: [
      new Text({ es: "Los campos del ", en: "The " }),
      new PageLink({ target: () => SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
      new Text({
        es: " se definen de la misma forma que al definir el cuerpo la ruta ",
        en: " fields are defined in the same way as the ",
      }),
      new PageLink({
        target: () => SCHEMA_OBJECT,
        anchor: () => SCHEMA_OBJECT_BODY,
        text: [new Text({ es: "api/schema", en: "api/schema" })],
      }),
      new Text({ es: "", en: " route body" }),
    ],
    params: [],
    required: true,
    types: [],
  },
  {
    name: "count",
    description: [
      new Text({ es: "Cantidad de documentos a generar", en: "Count of documents to generate" }),
    ],
    required: true,
    types: [CommonType.Number],
    params: [],
  },
]

export const PARAMS_BLOCK = new ParamsTable(params)

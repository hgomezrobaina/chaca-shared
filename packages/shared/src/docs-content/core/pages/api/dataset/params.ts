import { CommonType, PageLink, Param, ParamsTable, Text } from "../../../../../content-model"
import { BODY as SCHEMA_OBJECT_BODY, SCHEMA_OBJECT } from "../schema-object"
import { API_PARAMS } from "../../../../constants/api-params"
import { SCHEMA } from "../../concepts/concepts-section"

const schemaParams: Param[] = [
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

const { SEED_PARAM } = API_PARAMS

const params: Param[] = [
  {
    name: "schemas",
    description: [
      new Text({
        es: "Objeto donde cada propiedad define un schema del dataset; el nombre de la propiedad es el nombre del schema",
        en: "Object where each property defines a schema of the dataset; the property name is the schema name",
      }),
    ],
    params: schemaParams,
    required: true,
    types: ["Record<string, { schema, count }>"],
  },
  SEED_PARAM,
]

export const PARAMS_BLOCK = new ParamsTable(params)

import { PageLink, Param, ParamsTable, Text } from "../../../../../content-model"
import { BODY as SCHEMA_OBJECT_BODY, SCHEMA_OBJECT } from "../schema-object"
import { SCHEMA } from "../../concepts/concepts-section"
import { API_PARAMS } from "../../../../constants/api-params"

const { FILENAME_PARAM, FORMAT_PARAM } = API_PARAMS

const params: Param[] = [
  FILENAME_PARAM,
  FORMAT_PARAM,
  {
    name: "schema",
    required: true,
    description: [
      new Text({ es: "Objeto con la definición del ", en: "Object with the " }),
      new PageLink({ target: () => SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
      new Text({
        es: ". Se define de la misma forma que el cuerpo de la ruta ",
        en: " definition. It is defined in the same way as the ",
      }),
      new PageLink({
        target: () => SCHEMA_OBJECT,
        anchor: () => SCHEMA_OBJECT_BODY,
        text: [new Text({ es: "api/schema", en: "api/schema" })],
      }),
      new Text({ es: "", en: " route body" }),
    ],
    params: [],
    types: [],
  },
]

export const BODY_BLOCK = new ParamsTable(params)

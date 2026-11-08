import { COMMON_TYPES, InlineCode, Param, ParamsTable, Text } from "@chacajs/content-model"
import { FIELD_PARAM_DESCRIPTION, UNIQUE_PARAM_DESCRIPTION } from "../../../../constants/ref-params"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS } = API_PARAMS
const params: Param[] = [
  TYPE("ref"),
  {
    name: "ref",
    description: FIELD_PARAM_DESCRIPTION,
    params: [],
    required: true,
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "unique",
    default: "false",
    description: UNIQUE_PARAM_DESCRIPTION,
    params: [],
    types: [COMMON_TYPES.BOOLEAN],
    required: false,
  },
  {
    name: "nullOnEmpty",
    description: [
      new Text({ es: "Se devolverá ", en: "A " }),
      new InlineCode("null"),
      new Text({
        es: " como resultado en caso de que no existan documentos a referenciar.",
        en: " value will be returned if there are no documents to reference.",
      }),
    ],
    params: [],
    required: false,
    default: "false",
    types: [COMMON_TYPES.BOOLEAN],
  },
  ...COMMON_PARAMS,
]

export const REF_PARAMS_BLOCK = new ParamsTable(params)

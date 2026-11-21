import { CommonType, InlineCode, Param, ParamsTable, Text } from "../../../../../content-model"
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
    types: [CommonType.String],
  },
  {
    name: "unique",
    default: "false",
    description: UNIQUE_PARAM_DESCRIPTION,
    params: [],
    types: [CommonType.Boolean],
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
    types: [CommonType.Boolean],
  },
  ...COMMON_PARAMS,
]

export const REF_PARAMS_BLOCK = new ParamsTable(params)

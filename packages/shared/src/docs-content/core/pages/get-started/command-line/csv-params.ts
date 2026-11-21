import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { CommonType } from "../../../../../content-model"
import { CSV_PARAMS } from "../../../../../param-definitions"

const {
  EXPAND_ARRAY_OBJECTS,
  EXPAND_NESTED_OBJECTS,
  SORT_HEADER,
  TRIM_FIELDS_DESC,
  TRIM_HEADERS_DESC,
  UNWIND_ARRAYS,
  ZIP_PARAM,
} = CSV_PARAMS

export const CSV_PARAMS_BLOCK = CliParamsBuilder.build([
  ZIP_PARAM,
  UNWIND_ARRAYS,
  EXPAND_ARRAY_OBJECTS,
  EXPAND_NESTED_OBJECTS,
  SORT_HEADER,
  {
    name: "trimFields",
    description: TRIM_FIELDS_DESC,
    params: [],
    required: false,
    default: "false",
    types: [CommonType.Boolean],
  },
  {
    name: "trimHeaders",
    description: TRIM_HEADERS_DESC,
    params: [],
    required: false,
    default: "false",
    types: [CommonType.Boolean],
  },
])

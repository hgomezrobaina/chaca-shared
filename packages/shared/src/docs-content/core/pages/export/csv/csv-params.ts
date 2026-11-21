import { Param, ParamsTable } from "../../../../../content-model"
import { CSV_PARAMS } from "../../../../../param-definitions"

const {
  EXPAND_ARRAY_OBJECTS,
  EXPAND_NESTED_OBJECTS,
  SORT_HEADER,
  UNWIND_ARRAYS,
  EXT,
  ZIP_PARAM,
  DELIMITERS,
  EXCLUDE_KEYS,
  TRIM,
  PARSE_VALUE,
  KEYS,
} = CSV_PARAMS

const params: Param[] = [
  EXT,
  ZIP_PARAM,
  EXPAND_ARRAY_OBJECTS,
  EXPAND_NESTED_OBJECTS,
  SORT_HEADER,
  UNWIND_ARRAYS,
  EXCLUDE_KEYS,
  TRIM,
  DELIMITERS,
  PARSE_VALUE,
  KEYS,
]

export const CSV_PARAMS_BLOCK = new ParamsTable(params)

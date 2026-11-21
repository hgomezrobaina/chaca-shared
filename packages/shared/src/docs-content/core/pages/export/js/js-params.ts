import { Param, ParamsTable } from "../../../../../content-model"
import { JS_PARAMS } from "../../../../../param-definitions"

const { EXT, ZIP_PARAM, SEPARATE, INDENT, SKIP_INVALID } = JS_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, SEPARATE, INDENT, SKIP_INVALID]

export const JS_PARAMS_BLOCK = new ParamsTable(params)

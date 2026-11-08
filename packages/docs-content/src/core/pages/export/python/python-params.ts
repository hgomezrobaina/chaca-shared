import { Param, ParamsTable } from "@chacajs/content-model"
import { PYTHON_PARAMS } from "@chacajs/param-definitions"

const { DECLARATION, EXT, ZIP_PARAM, INDENT, SEPARATE, SKIP_INVALID } = PYTHON_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, DECLARATION, INDENT, SEPARATE, SKIP_INVALID]

export const PYTHON_PARAMS_BLOCK = new ParamsTable(params)

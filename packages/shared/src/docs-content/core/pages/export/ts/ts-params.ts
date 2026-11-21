import { Param, ParamsTable } from "../../../../../content-model"
import { TS_PARAMS } from "../../../../../param-definitions"

const { DECLARATION, EXT, INDENT, SEPARATE, SKIP_INVALID, ZIP_PARAM } = TS_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, DECLARATION, SEPARATE, INDENT, SKIP_INVALID]

export const TS_PARAMS_BLOCK = new ParamsTable(params)

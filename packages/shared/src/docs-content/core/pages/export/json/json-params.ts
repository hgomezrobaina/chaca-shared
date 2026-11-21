import { Param, ParamsTable } from "../../../../../content-model"
import { JSON_PARAMS } from "../../../../../param-definitions"

const { ZIP_PARAM, EXT, SEPARATE, INDENT } = JSON_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, SEPARATE, INDENT]

export const JSON_PARAMS_BLOCK = new ParamsTable(params)

import { Param, ParamsTable } from "@chacajs/content-model"
import { YAML_PARAMS } from "@chacajs/param-definitions"

const { LINE_WIDTH, EXT, INDENT, SEPARATE, SORT_KEYS, ZIP_PARAM } = YAML_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, SEPARATE, INDENT, LINE_WIDTH, SORT_KEYS]

export const YAML_PARAMS_BLOCK = new ParamsTable(params)

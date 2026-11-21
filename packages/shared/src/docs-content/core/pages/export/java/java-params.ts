import { Param, ParamsTable } from "../../../../../content-model"
import { JAVA_PARAMS } from "../../../../../param-definitions"

const { DECLARATION, PACKAGE, EXT, INDENT, SKIP_INVALID, ZIP_PARAM } = JAVA_PARAMS

const params: Param[] = [EXT, ZIP_PARAM, DECLARATION, INDENT, SKIP_INVALID, PACKAGE]

export const JAVA_PARAMS_BLOCK = new ParamsTable(params)

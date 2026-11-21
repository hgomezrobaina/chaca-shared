import { Param, ParamsTable } from "../../../../../content-model"
import { DUMP_CONFIG_PARAM } from "../../../../constants/export-params"
import { COUNT_PARAM } from "./domain/count"

const params: Param[] = [COUNT_PARAM, DUMP_CONFIG_PARAM]

export const TRANSFORM_PARAMS_BLOCK = new ParamsTable(params)

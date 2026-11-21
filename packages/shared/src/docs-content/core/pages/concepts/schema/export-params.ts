import { Param, ParamsTable } from "../../../../../content-model"
import { FILE_CONFIG_PARAM } from "../../../../constants/export-params"
import { COUNT_PARAM } from "./domain/count"

const params: Param[] = [COUNT_PARAM, FILE_CONFIG_PARAM]

export const EXPORT_PARAMS_BLOCK = new ParamsTable(params)

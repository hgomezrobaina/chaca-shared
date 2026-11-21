import { Param, ParamsTable } from "../../../../../content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { COUNT_PARAM } = API_PARAMS

const params: Param[] = [COUNT_PARAM]

export const QUERY_PARAMS_BLOCK = new ParamsTable(params)

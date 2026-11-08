import { Param, ParamsTable } from "@chacajs/content-model"
import { CURRENT_FIELDS_PARAM, DATASET_STORE_PARAM } from "../../../../constants/function-params"
import { REF_FIELDS_PARAM } from "@chacajs/param-definitions"

const params: Param[] = [CURRENT_FIELDS_PARAM, REF_FIELDS_PARAM, DATASET_STORE_PARAM]

export const WHERE_PARAMS_BLOCK = new ParamsTable(params)

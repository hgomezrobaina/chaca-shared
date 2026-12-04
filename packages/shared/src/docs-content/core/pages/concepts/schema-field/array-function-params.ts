import { Param, ParamsTable } from "../../../../../content-model"
import {
  CURRENT_FIELDS_PARAM,
  DATASET_STORE_PARAM,
  MODULES_PARAM,
} from "../../../../constants/function-params"

const params: Param[] = [CURRENT_FIELDS_PARAM, DATASET_STORE_PARAM, MODULES_PARAM]

export const ARRAY_FUNCTION_PARAMS_BLOCK = new ParamsTable(params)

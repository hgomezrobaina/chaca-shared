import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { JSON_PARAMS } from "../../../../../param-definitions"

const { ZIP_PARAM, INDENT, SEPARATE } = JSON_PARAMS

export const JSON_PARAMS_BLOCK = CliParamsBuilder.build([ZIP_PARAM, SEPARATE, INDENT])

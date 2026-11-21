import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { JS_PARAMS } from "../../../../../param-definitions"

const { SKIP_INVALID, ZIP_PARAM, SEPARATE, INDENT } = JS_PARAMS

export const JS_PARAMS_BLOCK = CliParamsBuilder.build([ZIP_PARAM, SEPARATE, INDENT, SKIP_INVALID])

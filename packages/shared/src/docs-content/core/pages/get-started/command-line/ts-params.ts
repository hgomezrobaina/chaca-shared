import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { TS_PARAMS } from "../../../../../param-definitions"

const { DECLARATION, ZIP_PARAM, INDENT, SEPARATE, SKIP_INVALID } = TS_PARAMS

export const TS_PARAMS_BLOCK = CliParamsBuilder.build([
  ZIP_PARAM,
  SKIP_INVALID,
  SEPARATE,
  INDENT,
  DECLARATION,
])

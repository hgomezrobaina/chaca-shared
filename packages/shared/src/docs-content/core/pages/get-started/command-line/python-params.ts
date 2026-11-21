import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { PYTHON_PARAMS } from "../../../../../param-definitions"

const { DECLARATION, SEPARATE, SKIP_INVALID, INDENT, ZIP_PARAM } = PYTHON_PARAMS

export const PYTHON_PARAMS_BLOCK = CliParamsBuilder.build([
  ZIP_PARAM,
  INDENT,
  SEPARATE,
  SKIP_INVALID,
  DECLARATION,
])

import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { JAVA_PARAMS } from "../../../../../param-definitions"

const { DECLARATION, PACKAGE, SKIP_INVALID, INDENT, ZIP_PARAM } = JAVA_PARAMS

export const JAVA_PARAMS_BLOCK = CliParamsBuilder.build([
  ZIP_PARAM,
  INDENT,
  SKIP_INVALID,
  DECLARATION,
  PACKAGE,
])

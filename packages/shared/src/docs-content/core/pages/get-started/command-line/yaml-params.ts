import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { YAML_PARAMS } from "../../../../../param-definitions"

const { LINE_WIDTH, ZIP_PARAM, SEPARATE, INDENT, SORT_KEYS } = YAML_PARAMS

export const YAML_PARAMS_BLOCK = CliParamsBuilder.build([
  ZIP_PARAM,
  SEPARATE,
  INDENT,
  LINE_WIDTH,
  SORT_KEYS,
])

import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { sqlParams } from "../../../../../param-definitions"

function sqlBlock(format: string) {
  const { DECLARATION, GENERATE_IDS, ZIP_PARAM, SKIP_INVALID } = sqlParams(format)

  return CliParamsBuilder.build([ZIP_PARAM, SKIP_INVALID, DECLARATION, GENERATE_IDS])
}

export const POSTGRESQL_PARAMS_BLOCK = sqlBlock("postgresql")
export const MYSQL_PARAMS_BLOCK = sqlBlock("mysql")
export const SQLITE_PARAMS_BLOCK = sqlBlock("sqlite")

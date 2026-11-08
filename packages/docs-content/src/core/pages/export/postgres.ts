import { SqlPage } from "./sql-page"
import { POSTGRES_DIALECT } from "./sql-dialect"

export const POSTGRES = new SqlPage({
  slug: "postgres",
  title: "PostgresSQL",
  dialect: POSTGRES_DIALECT,
})

import { SqlPage } from "./sql-page"
import { SQLITE_DIALECT } from "./sql-dialect"

export const SQLITE = new SqlPage({
  slug: "sqlite",
  title: "SQLite",
  dialect: SQLITE_DIALECT,
})

import { SqlPage } from "./sql-page"
import { MYSQL_DIALECT } from "./sql-dialect"

export const MYSQL = new SqlPage({
  slug: "mysql",
  title: "MySQL",
  dialect: MYSQL_DIALECT,
})

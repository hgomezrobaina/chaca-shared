import { describe, expect, it } from "vitest"
import { DataTable, DocBlock } from "../../../content-model"
import { MYSQL, POSTGRES, SQLITE } from "../../core/pages/export/export-section"
import { DatasetSample } from "../../core/content/dataset-sample"
import { SqlPage } from "../../core/pages/export/sql-page"
import { FAKE_DOC_CONTEXT } from "../../testing/doc-fixtures"

const SQL_PAGES: SqlPage[] = [POSTGRES, MYSQL, SQLITE]

function shapeOf(blocks: DocBlock[]): string[] {
  return blocks.map((block) => {
    return block.constructor.name
  })
}

describe("sql pages", () => {
  it("are one template used for postgres, mysql and sqlite", () => {
    for (const page of SQL_PAGES) {
      expect(page).toBeInstanceOf(SqlPage)
    }

    expect(
      SQL_PAGES.map((page) => {
        return page.slug
      }),
    ).toEqual(["postgres", "mysql", "sqlite"])
  })

  it("share the same sequence of blocks, except for the notes after the types table", () => {
    const shapes = SQL_PAGES.map((page) => {
      const shape = shapeOf(page.content().blocks)
      const table = shape.indexOf("DataTable")

      return { upToTable: shape.slice(0, table + 1), notes: shape.slice(table + 1) }
    })

    expect(shapes[0].upToTable.length).toBeGreaterThan(10)
    expect(shapes[1].upToTable).toEqual(shapes[0].upToTable)
    expect(shapes[2].upToTable).toEqual(shapes[0].upToTable)

    for (const shape of shapes) {
      expect(new Set(shape.notes)).toEqual(new Set(["Paragraph"]))
    }
  })

  it("share the same headings", () => {
    const ids = SQL_PAGES.map((page) => {
      return page.headings(FAKE_DOC_CONTEXT).map((heading) => {
        return heading.id
      })
    })

    expect(ids[0]).toContain("types")
    expect(ids[1]).toEqual(ids[0])
    expect(ids[2]).toEqual(ids[0])
  })

  it("export each page with its own format", () => {
    const formats = SQL_PAGES.map((page) => {
      const sample = page.content().blocks.find((block) => {
        return block instanceof DatasetSample
      })

      return sample instanceof DatasetSample ? sample.format : null
    })

    expect(formats).toEqual(["postgresql", "mysql", "sqlite"])
  })

  it("differ in the column types of their data type table", () => {
    const columns = SQL_PAGES.map((page) => {
      const table = page.content().blocks.find((block) => {
        return block instanceof DataTable
      })

      return table instanceof DataTable ? JSON.stringify(table.rows) : ""
    })

    expect(columns[0]).not.toBe("")
    expect(new Set(columns).size).toBe(3)
  })
})

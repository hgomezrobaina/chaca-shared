import { describe, expect, it } from "vitest"
import { CodeExample, Heading, ParamsTable } from "@chacajs/content-model"
import { GET_STARTED_SECTION } from "../../constants/docs"
import { UTILS } from "../../core/pages/get-started/utils"
import { COMMAND_LINE } from "../../core/pages/get-started/command-line"
import { buildDocContext } from "../../testing/doc-builders"

describe("get started pages", () => {
  it("are the introduction, usage, command line, utils and benchmarks pages in that order", () => {
    expect(
      GET_STARTED_SECTION.pages.map((page) => {
        return page.slug
      }),
    ).toEqual(["introduction", "usage", "cli", "utils", "benchmarks"])
  })

  it("document every util method with a heading, its params and an example", () => {
    const blocks = UTILS.content().blocks
    const headings = blocks.filter((block) => {
      return block instanceof Heading
    })
    const tables = blocks.filter((block) => {
      return block instanceof ParamsTable
    })
    const examples = blocks.filter((block) => {
      return block instanceof CodeExample
    })

    expect(headings).toHaveLength(11)
    expect(tables).toHaveLength(11)
    expect(examples).toHaveLength(10)
  })

  it("show every cli param with the double dash prefix", () => {
    const tables = COMMAND_LINE.content().blocks.filter((block) => {
      return block instanceof ParamsTable
    })

    expect(tables.length).toBeGreaterThan(0)

    for (const table of tables) {
      for (const param of table.params) {
        expect(param.name.startsWith("--")).toBe(true)
      }
    }
  })

  it("link the command line page to one heading for every export format", () => {
    const formats = [
      "csv",
      "java",
      "json",
      "js",
      "python",
      "ts",
      "yaml",
      "postgresql",
      "mysql",
      "sqlite",
    ]
    const ids = COMMAND_LINE.headings(buildDocContext()).map((heading) => {
      return heading.id
    })

    for (const format of formats) {
      expect(ids).toContain(format)
    }
  })
})

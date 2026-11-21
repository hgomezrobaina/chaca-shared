import { describe, expect, it } from "vitest"
import { Text } from "@chacajs/content-model"
import { WebParam } from "../core/web-param"
import {
  WEB_INDENT,
  WEB_SEPARATE,
  WEB_SKIP_INVALID,
  buildDeclarationParam,
} from "../constants/web/common-web-params"
import {
  WEB_EXPAND_ARRAY_OBJECTS,
  WEB_EXPAND_NESTED_OBJECTS,
  WEB_SORT_HEADER,
  WEB_UNWIND_ARRAYS,
} from "../constants/web/csv-web-params"
import { JAVA_DECLARATION, WEB_PACKAGE } from "../constants/web/java-web-params"
import { PYTHON_DECLARATION } from "../constants/web/python-web-params"
import { sqlWebParams } from "../constants/web/sql-web-params"
import { TS_DECLARATION } from "../constants/web/ts-web-params"
import { WEB_LINE_WIDTH, WEB_SORT_KEYS } from "../constants/web/yaml-web-params"

const { WEB_GENERATE_IDS, DECLARATION: SQL_DECLARATION } = sqlWebParams("postgresql")

const WEB_PARAMS: WebParam[] = [
  WEB_INDENT,
  WEB_SEPARATE,
  WEB_SKIP_INVALID,
  WEB_EXPAND_ARRAY_OBJECTS,
  WEB_EXPAND_NESTED_OBJECTS,
  WEB_SORT_HEADER,
  WEB_UNWIND_ARRAYS,
  WEB_PACKAGE,
  JAVA_DECLARATION,
  PYTHON_DECLARATION,
  TS_DECLARATION,
  WEB_LINE_WIDTH,
  WEB_SORT_KEYS,
  WEB_GENERATE_IDS,
  SQL_DECLARATION,
]

describe("web params", () => {
  it("have a title in both languages", () => {
    for (const param of WEB_PARAMS) {
      expect(param.title.en.length).toBeGreaterThan(0)
      expect(param.title.es.length).toBeGreaterThan(0)
    }
  })

  it("have a non-empty description", () => {
    for (const param of WEB_PARAMS) {
      expect(param.description.length).toBeGreaterThan(0)
    }
  })

  it("builds a declaration-only param with its given description", () => {
    const description = [new Text({ en: "declaration", es: "declaración" })]
    const param = buildDeclarationParam(description)

    expect(param.title.en.length).toBeGreaterThan(0)
    expect(param.title.es.length).toBeGreaterThan(0)
    expect(param.description).toBe(description)
  })
})

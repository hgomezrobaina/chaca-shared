import { COMMON_TYPES, Param } from "@chacajs/content-model"
import { describe, expect, it } from "vitest"
import { CliParamsBuilder } from "../../helpers/cli-params-builder"

function buildParam(name: string, alias?: string): Param {
  return {
    name: name,
    alias: alias,
    description: [],
    required: false,
    params: [],
    types: [COMMON_TYPES.STRING],
  }
}

describe("CliParamsBuilder", () => {
  it("prefixes every name with two dashes", () => {
    const table = CliParamsBuilder.build([buildParam("config"), buildParam("output")])

    expect(
      table.params.map((param) => {
        return param.name
      }),
    ).toEqual(["--config", "--output"])
  })

  it("prefixes the alias with one dash and leaves it empty when there is none", () => {
    const table = CliParamsBuilder.build([buildParam("config", "c"), buildParam("output")])

    expect(
      table.params.map((param) => {
        return param.alias
      }),
    ).toEqual(["-c", undefined])
  })

  it("does not change the original params", () => {
    const original = buildParam("config", "c")

    CliParamsBuilder.build([original])

    expect(original.name).toBe("config")
    expect(original.alias).toBe("c")
  })
})

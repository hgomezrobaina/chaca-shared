import { describe, expect, it } from "vitest"
import { CODE_THEME, CONTRAST_PAIRS, ROLES, SERIES_COLORS } from "../generated/brand-data"
import { contrastRatio } from "./color-math"

const TEXT = 4.5
const UI = 3

type Mode = "light" | "dark"

function role({ name, mode }: { name: keyof typeof ROLES; mode: Mode }): string {
  return ROLES[name][mode]
}

describe("brand.json contrast pairs", () => {
  it("has the 21 pairs of the brand", () => {
    expect(CONTRAST_PAIRS).toHaveLength(21)
  })

  for (const pair of CONTRAST_PAIRS) {
    it(`${pair.fg} on ${pair.bg} reaches its ${pair.use} threshold`, () => {
      const threshold = pair.use === "text" ? TEXT : UI

      expect(contrastRatio({ fg: pair.fgHex, bg: pair.bgHex })).toBeGreaterThanOrEqual(threshold)
    })
  }
})

describe("interface roles", () => {
  const rows: { fg: keyof typeof ROLES; bg: keyof typeof ROLES; min: number }[] = [
    { fg: "text", bg: "bg", min: TEXT },
    { fg: "text", bg: "surface", min: TEXT },
    { fg: "text", bg: "surface-2", min: TEXT },
    { fg: "text-muted", bg: "bg", min: TEXT },
    { fg: "text-muted", bg: "surface", min: TEXT },
    { fg: "link", bg: "bg", min: TEXT },
    { fg: "link", bg: "surface", min: TEXT },
    { fg: "on-primary", bg: "primary", min: TEXT },
    { fg: "on-primary", bg: "primary-hover", min: TEXT },
    { fg: "on-primary", bg: "plane", min: TEXT },
    { fg: "on-accent", bg: "accent", min: TEXT },
    { fg: "focus", bg: "bg", min: UI },
    { fg: "border-strong", bg: "bg", min: UI },
    { fg: "success", bg: "bg", min: TEXT },
    { fg: "danger", bg: "bg", min: TEXT },
    { fg: "info", bg: "bg", min: TEXT },
    { fg: "warning", bg: "bg", min: TEXT },
    { fg: "warning", bg: "warning-subtle", min: TEXT },
    { fg: "series-chaca", bg: "bg", min: UI },
    { fg: "series-faker", bg: "bg", min: UI },
    { fg: "series-chance", bg: "bg", min: UI },
    { fg: "series-falso", bg: "bg", min: UI },
  ]

  for (const mode of ["light", "dark"] as const) {
    for (const row of rows) {
      it(`${row.fg} on ${row.bg} reaches ${row.min}:1 in ${mode} mode`, () => {
        const ratio = contrastRatio({
          fg: role({ name: row.fg, mode }),
          bg: role({ name: row.bg, mode }),
        })

        expect(ratio).toBeGreaterThanOrEqual(row.min)
      })
    }
  }

  it("matches the derived values of the design", () => {
    expect(ROLES["surface-2"]).toEqual({ light: "#e9e3ed", dark: "#281f2f" })
    expect(ROLES.border).toEqual({ light: "#dedae1", dark: "#342d3a" })
    expect(ROLES["border-strong"]).toEqual({ light: "#8b8291", dark: "#6e6675" })
    expect(ROLES["primary-subtle"]).toEqual({ light: "#f7f0fa", dark: "#351c41" })
    expect(ROLES["warning-subtle"]).toEqual({ light: "#fff6e0", dark: "#382720" })
  })

  it("keeps the series colors equal to the series roles", () => {
    expect(SERIES_COLORS.light.chaca).toBe(ROLES["series-chaca"].light)
    expect(SERIES_COLORS.dark.falso).toBe(ROLES["series-falso"].dark)
  })
})

describe("CODE_THEME", () => {
  for (const mode of ["light", "dark"] as const) {
    for (const [syntax, color] of Object.entries(CODE_THEME[mode])) {
      it(`${syntax} reaches 4.5:1 on surface in ${mode} mode`, () => {
        expect(
          contrastRatio({ fg: color, bg: role({ name: "surface", mode }) }),
        ).toBeGreaterThanOrEqual(TEXT)
      })
    }
  }
})

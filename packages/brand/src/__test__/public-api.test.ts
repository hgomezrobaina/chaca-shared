import { describe, expect, it } from "vitest"
import * as brand from "../index"
import * as vite from "../vite"

describe("public API", () => {
  it("exports exactly the documented names from the main entry", () => {
    expect(Object.keys(brand).sort()).toEqual(
      [
        "BRAND",
        "CHAMFER",
        "CODE_THEME",
        "COLOR_MODE",
        "CONTRAST_PAIRS",
        "ELEVATION",
        "EMAIL_THEME",
        "LOGO_PATHS",
        "MOTION",
        "PALETTE",
        "SERIES_COLORS",
        "THEME_PREFERENCE",
        "ThemeController",
        "resolveColorMode",
      ].sort(),
    )
  })

  it("exports exactly the plugin from the vite entry", () => {
    expect(Object.keys(vite)).toEqual(["brandThemePlugin"])
  })

  it("keeps the brand name and version", () => {
    expect(brand.BRAND.name).toBe("Chaca")
    expect(brand.BRAND.version).toBe("1.2.0")
  })

  it("keeps the three pieces of the symbol", () => {
    expect(brand.LOGO_PATHS.symbol.pieces).toHaveLength(3)
  })
})

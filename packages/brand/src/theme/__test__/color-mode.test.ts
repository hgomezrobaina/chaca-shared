import { describe, expect, it } from "vitest"
import { COLOR_MODE, THEME_PREFERENCE, isThemePreference, resolveColorMode } from "../color-mode"

describe("resolveColorMode", () => {
  const cases = [
    { preference: THEME_PREFERENCE.SYSTEM, systemPrefersDark: false, expected: COLOR_MODE.LIGHT },
    { preference: THEME_PREFERENCE.SYSTEM, systemPrefersDark: true, expected: COLOR_MODE.DARK },
    { preference: THEME_PREFERENCE.LIGHT, systemPrefersDark: false, expected: COLOR_MODE.LIGHT },
    { preference: THEME_PREFERENCE.LIGHT, systemPrefersDark: true, expected: COLOR_MODE.LIGHT },
    { preference: THEME_PREFERENCE.DARK, systemPrefersDark: false, expected: COLOR_MODE.DARK },
    { preference: THEME_PREFERENCE.DARK, systemPrefersDark: true, expected: COLOR_MODE.DARK },
  ]

  for (const { preference, systemPrefersDark, expected } of cases) {
    it(`resolves ${preference} with systemPrefersDark=${systemPrefersDark} to ${expected}`, () => {
      expect(resolveColorMode({ preference, systemPrefersDark })).toBe(expected)
    })
  }
})

describe("THEME_PREFERENCE", () => {
  it("uses the same values as the server", () => {
    expect(Object.values(THEME_PREFERENCE)).toEqual(["SYSTEM", "LIGHT", "DARK"])
  })

  it("rejects the lowercase values of the old ThemeProvider", () => {
    expect(isThemePreference("dark")).toBe(false)
    expect(isThemePreference("light")).toBe(false)
    expect(isThemePreference("DARK")).toBe(true)
  })
})

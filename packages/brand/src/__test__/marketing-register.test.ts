import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"
import { CHAMFER, ELEVATION, RADII, ROLES } from "../generated/brand-data"

const CSS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "css")
const THEME_CSS = readFileSync(resolve(CSS_DIR, "theme.css"), "utf8")
const TOKENS_CSS = readFileSync(resolve(CSS_DIR, "tokens.css"), "utf8")

describe("marketing register tokens", () => {
  it("paints the plane with orchid in light mode and orchid 700 in dark mode", () => {
    expect(ROLES.plane).toEqual({ light: ROLES.primary.light, dark: ROLES["primary-hover"].dark })
  })

  it("uses ink for the hard shadow in light mode and orchid 700 over neutral in dark mode", () => {
    expect(ROLES.hard).toEqual({ light: ROLES.text.light, dark: "#7f1ba0" })
  })

  it("changes the hard shadow over the plane only in dark mode", () => {
    expect(ROLES["hard-plane"].light).toBe(ROLES.hard.light)
    expect(ROLES["hard-plane"].dark).not.toBe(ROLES.plane.dark)
    expect(ROLES["hard-plane"].dark).toBe("#221b27")
  })

  it("keeps the hard shadow without blur and halves its offset for small screens", () => {
    expect(ELEVATION.hard).toEqual({ x: 16, y: 16, blur: 0, spread: 0 })
    expect(ELEVATION["hard-sm"]).toEqual({ x: 8, y: 8, blur: 0, spread: 0 })
  })

  it("exposes the hard shadows to Tailwind with the color of the hard role", () => {
    expect(THEME_CSS).toContain("--shadow-hard: 16px 16px 0 0 var(--brand-hard);")
    expect(THEME_CSS).toContain("--shadow-hard-sm: 8px 8px 0 0 var(--brand-hard);")
  })

  it("exposes the new roles and the card radius to Tailwind", () => {
    for (const role of ["plane", "hard", "hard-plane"]) {
      expect(THEME_CSS).toContain(`--color-${role}: var(--brand-${role});`)
    }

    expect(RADII.xl).toBe(16)
    expect(THEME_CSS).toContain("--radius-xl: 16px;")
  })

  it("keeps the three chamfer sizes of the brand", () => {
    expect(CHAMFER).toEqual({ sm: 8, md: 12, lg: 18 })
    expect(TOKENS_CSS).toContain("--brand-chamfer-md: 12px;")
  })

  it("ships one chamfer utility per size, cutting the top left corner without a radius and with the focus ring inside", () => {
    // Prettier decide cómo parte el polígono: se compara sin saltos ni espacios junto al paréntesis.
    const flatTheme = THEME_CSS.replace(/\s+/g, " ").replace(/\( /g, "(").replace(/ \)/g, ")")

    for (const size of Object.keys(CHAMFER)) {
      const token = `var(--brand-chamfer-${size})`
      const start = flatTheme.indexOf(`@utility chamfer-${size} {`)
      const utility = flatTheme.slice(start, flatTheme.indexOf("}", start))

      expect(start).toBeGreaterThan(-1)
      expect(utility).toContain(`polygon(${token} 0, 100% 0, 100% 100%, 0 100%, 0 ${token})`)
      expect(utility).toContain("border-radius: 0;")
      // el recorte se comería un anillo de foco exterior
      expect(utility).toContain("outline-offset: -4px;")
    }
  })
})

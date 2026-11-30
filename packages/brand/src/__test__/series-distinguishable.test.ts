import { describe, expect, it } from "vitest"
import { SERIES_COLORS } from "../generated/brand-data"
import { VISION, deltaE } from "./color-math"

// CIE76: por encima de 15 dos colores se distinguen sin esfuerzo. La peor pareja medida es 17.9
// (tritanopia, modo oscuro).
const MIN_DELTA_E = 15

describe("SERIES_COLORS", () => {
  for (const mode of ["light", "dark"] as const) {
    for (const vision of [undefined, ...Object.values(VISION)]) {
      it(`keeps the four series apart in ${mode} mode for ${vision ?? "normal vision"}`, () => {
        const colors = Object.values(SERIES_COLORS[mode])
        const distances = colors.flatMap((a, index) =>
          colors.slice(index + 1).map((b) => deltaE({ a, b, vision })),
        )

        expect(Math.min(...distances)).toBeGreaterThanOrEqual(MIN_DELTA_E)
      })
    }
  }
})

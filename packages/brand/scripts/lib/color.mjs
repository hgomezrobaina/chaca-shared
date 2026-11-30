/** Mezcla de colores en sRGB, la misma que usa el diseño para los derivados (design.md § Tokens). */

function toRgb(hex) {
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16))
}

function toHex(rgb) {
  return `#${rgb.map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`
}

/** `base` con `amount` (0 a 1) de `tint` encima. */
export function mix({ base, tint, amount }) {
  const from = toRgb(base)
  const to = toRgb(tint)

  return toHex(from.map((value, index) => value * (1 - amount) + to[index] * amount))
}

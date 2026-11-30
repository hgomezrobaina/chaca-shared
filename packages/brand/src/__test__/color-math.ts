/** Matemática de color para las pruebas: contraste WCAG y distancia entre colores bajo daltonismo. */

type Rgb = [number, number, number]

export enum VISION {
  PROTANOPIA = "protanopia",
  DEUTERANOPIA = "deuteranopia",
  TRITANOPIA = "tritanopia",
}

// Matrices de simulación (Machado et al., 2009, severidad 1.0), sobre RGB lineal.
const CVD_MATRICES: Record<VISION, number[][]> = {
  [VISION.PROTANOPIA]: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  [VISION.DEUTERANOPIA]: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  [VISION.TRITANOPIA]: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
}

function toRgb(hex: string): Rgb {
  return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255) as Rgb
}

function toLinear(channel: number): number {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}

function linearRgb(hex: string): Rgb {
  return toRgb(hex).map(toLinear) as Rgb
}

function luminance(hex: string): number {
  const [r, g, b] = linearRgb(hex)

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio({ fg, bg }: { fg: string; bg: string }): number {
  const [lighter, darker] = [luminance(fg), luminance(bg)].sort((a, b) => b - a)

  return (lighter + 0.05) / (darker + 0.05)
}

function lab([r, g, b]: Rgb): Rgb {
  const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b
  const z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)

  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))]
}

function simulate({ hex, vision }: { hex: string; vision?: VISION }): Rgb {
  const linear = linearRgb(hex)

  if (!vision) {
    return linear
  }

  const matrix = CVD_MATRICES[vision]

  return matrix.map((row) =>
    Math.min(1, Math.max(0, row[0] * linear[0] + row[1] * linear[1] + row[2] * linear[2])),
  ) as Rgb
}

/** Distancia CIE76 entre dos colores, tal como los vería una persona con `vision`. */
export function deltaE({ a, b, vision }: { a: string; b: string; vision?: VISION }): number {
  const [l1, a1, b1] = lab(simulate({ hex: a, vision }))
  const [l2, a2, b2] = lab(simulate({ hex: b, vision }))

  return Math.hypot(l1 - l2, a1 - a2, b1 - b2)
}

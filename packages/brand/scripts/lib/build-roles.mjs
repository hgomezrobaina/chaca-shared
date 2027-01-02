import { mix } from "./color.mjs"

/** La única capa de una sombra de `brand.json → elevation`; falla si el nivel no existe. */
function shadowLayer({ brand, level }) {
  const layer = brand.elevation?.[level]?.[0]

  if (!layer) {
    throw new Error(`brand.json no tiene la sombra '${level}' en elevation`)
  }

  // El color de la sombra sale tal cual como rol: una transparencia se perdería sin avisar.
  if ((layer.alpha ?? 1) !== 1) {
    throw new Error(
      `La sombra '${level}' de brand.json tiene alpha ${layer.alpha}: solo se admite 1`,
    )
  }

  return layer
}

/**
 * La sombra dura del registro de marketing (marca v1.2.0): una sola geometría, sin desenfoque, y
 * su versión de móvil con la mitad de desplazamiento. El color no va aquí: es el rol `hard`.
 */
export function buildElevation({ brand }) {
  const { x, y, blur, spread } = shadowLayer({ brand, level: "hard" })

  for (const level of ["hard-dark", "hard-dark-plane"]) {
    const other = shadowLayer({ brand, level })

    if (other.x !== x || other.y !== y || other.blur !== blur || other.spread !== spread) {
      throw new Error(`La sombra '${level}' de brand.json no tiene la geometría de 'hard'`)
    }
  }

  return {
    hard: { x, y, blur, spread },
    "hard-sm": { x: x / 2, y: y / 2, blur, spread },
  }
}

/**
 * Los roles de interfaz en claro y en oscuro, la tabla de `design.md § Tokens que ve Tailwind`.
 * Todo sale de `brand.json`: lo que no está en la paleta se deriva con las fórmulas del diseño.
 */
export function buildRoles({ brand }) {
  const palette = Object.fromEntries(brand.colors.palette.map((color) => [color.id, color.hex]))
  const dark = Object.fromEntries(
    Object.entries(brand.colors.dark)
      .filter(([, value]) => typeof value === "string")
      .map(([role, id]) => [role, palette[id]]),
  )
  const pick = (id) => {
    if (!palette[id]) {
      throw new Error(`brand.json no tiene el color '${id}'`)
    }

    return palette[id]
  }

  const light = {
    bg: pick("bg"),
    surface: pick("surface"),
    text: pick("text"),
    "text-muted": pick("text-muted"),
    link: pick("link"),
    "on-primary": pick("on-primary"),
    "on-accent": pick("on-accent"),
    success: pick("success"),
    danger: pick("danger"),
    info: pick("info"),
    warning: pick("warning"),
  }

  const roles = {
    bg: { light: light.bg, dark: dark.bg },
    surface: { light: light.surface, dark: dark.surface },
    "surface-2": {
      light: mix({ base: light.surface, tint: light["text-muted"], amount: 0.08 }),
      dark: mix({ base: dark.surface, tint: dark["text-muted"], amount: 0.08 }),
    },
    border: {
      light: mix({ base: light.bg, tint: light["text-muted"], amount: 0.2 }),
      dark: mix({ base: dark.bg, tint: dark["text-muted"], amount: 0.2 }),
    },
    "border-strong": {
      light: mix({ base: light.bg, tint: light["text-muted"], amount: 0.8 }),
      dark: mix({ base: dark.bg, tint: dark["text-muted"], amount: 0.6 }),
    },
    text: { light: light.text, dark: dark.text },
    "text-muted": { light: light["text-muted"], dark: dark["text-muted"] },
    link: { light: light.link, dark: dark.link },
    primary: { light: pick("orchid"), dark: pick("orchid") },
    "primary-hover": { light: pick("orchid-700"), dark: pick("orchid-700") },
    "on-primary": { light: light["on-primary"], dark: dark["on-primary"] },
    "primary-subtle": {
      light: mix({ base: pick("white"), tint: pick("orchid"), amount: 0.08 }),
      dark: mix({ base: dark.surface, tint: pick("orchid"), amount: 0.18 }),
    },
    accent: { light: pick("amber"), dark: pick("amber") },
    "on-accent": { light: light["on-accent"], dark: dark["on-accent"] },
    focus: { light: pick("orchid"), dark: pick("orchid-400") },
    // Registro de marketing: el plano de color y la sombra dura con su borde. Sobre el plano, en
    // oscuro, la sombra cambia de color (`hard-plane`) para no fundirse con él.
    plane: { light: pick("orchid"), dark: pick("orchid-700") },
    hard: {
      light: shadowLayer({ brand, level: "hard" }).color,
      dark: shadowLayer({ brand, level: "hard-dark" }).color,
    },
    "hard-plane": {
      light: shadowLayer({ brand, level: "hard" }).color,
      dark: shadowLayer({ brand, level: "hard-dark-plane" }).color,
    },
    success: { light: light.success, dark: dark.success },
    danger: { light: light.danger, dark: dark.danger },
    info: { light: light.info, dark: dark.info },
    warning: { light: light.warning, dark: dark.warning },
    "warning-subtle": {
      light: mix({ base: pick("white"), tint: pick("amber"), amount: 0.12 }),
      dark: mix({ base: dark.surface, tint: pick("amber"), amount: 0.12 }),
    },
    "series-chaca": { light: pick("orchid"), dark: pick("orchid-400") },
    "series-faker": { light: light.warning, dark: dark.warning },
    "series-chance": { light: light.info, dark: dark.info },
    "series-falso": { light: light.success, dark: dark.success },
  }

  return { palette, roles, light, dark }
}

function pickBy({ roles, mode }) {
  return (name) => roles[name][mode]
}

/** El tema de código sobre `surface` (design.md § Tema de código). */
export function buildCodeTheme({ roles, palette, light }) {
  const byMode = (mode) => pickBy({ roles, mode })

  return {
    light: {
      plain: byMode("light")("text"),
      keyword: palette["orchid-700"],
      // Éxito oscurecido: el verde de la paleta da 4.42:1 sobre `surface` y no llega a 4.5.
      string: mix({ base: light.success, tint: palette.ink, amount: 0.08 }),
      number: byMode("light")("warning"),
      function: byMode("light")("info"),
      comment: byMode("light")("text-muted"),
    },
    dark: {
      plain: byMode("dark")("text"),
      keyword: palette["orchid-400"],
      string: byMode("dark")("success"),
      number: byMode("dark")("warning"),
      function: byMode("dark")("info"),
      comment: byMode("dark")("text-muted"),
    },
  }
}

export function buildSeriesColors({ roles }) {
  const series = (mode) => ({
    chaca: roles["series-chaca"][mode],
    faker: roles["series-faker"][mode],
    chance: roles["series-chance"][mode],
    falso: roles["series-falso"][mode],
  })

  return { light: series("light"), dark: series("dark") }
}

/** Constantes del correo en hex, sin variables CSS (los clientes de correo no las soportan). */
export function buildEmailTheme({ roles, palette }) {
  const email = (mode) => {
    const role = pickBy({ roles, mode })

    return {
      pageBg: role("bg"),
      cardBg: role("surface"),
      text: role("text"),
      textMuted: role("text-muted"),
      border: role("border"),
      link: role("link"),
      primary: role("primary"),
      onPrimary: role("on-primary"),
      primarySubtle: role("primary-subtle"),
      primarySubtleText: mode === "light" ? palette["orchid-700"] : palette["orchid-400"],
      accent: role("accent"),
      warningSubtle: role("warning-subtle"),
      warningText: role("warning"),
    }
  }

  return { light: email("light"), dark: email("dark") }
}

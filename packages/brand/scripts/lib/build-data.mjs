import { buildLogoPaths } from "./logo-paths.mjs"
import {
  buildCodeTheme,
  buildElevation,
  buildEmailTheme,
  buildRoles,
  buildSeriesColors,
} from "./build-roles.mjs"

function resolveContrastPairs({ brand, palette }) {
  return brand.colors.pairs.map((pair) => {
    if (!palette[pair.fg] || !palette[pair.bg]) {
      throw new Error(`El par ${pair.fg}/${pair.bg} de brand.json usa un color que no existe`)
    }

    return {
      fg: pair.fg,
      bg: pair.bg,
      fgHex: palette[pair.fg],
      bgHex: palette[pair.bg],
      use: pair.use,
    }
  })
}

/** Los tamaños del chaflán de `brand.json → graphics.chaflan`; falla si la marca no los trae. */
function buildChamfer({ brand }) {
  const size = brand.graphics?.chaflan?.size

  if (!size) {
    throw new Error("brand.json no tiene graphics.chaflan.size")
  }

  return size
}

function buildTypography({ brand }) {
  const { families, scale, ratio, hierarchy } = brand.typography

  return {
    families: families.map((family) => ({
      id: family.id,
      family: family.family,
      weights: family.weights,
      fallback: family.fallback,
      files: family.files,
    })),
    scale,
    ratio,
    hierarchy,
  }
}

/** Todo lo que el paquete expone, sacado de `chaca-brand`. */
export function buildData({ source }) {
  const brand = source.json("brand.json")
  const { palette, roles, light } = buildRoles({ brand })

  return {
    brand: {
      name: brand.name,
      shortName: brand.shortName,
      slug: brand.slug,
      version: brand.version,
      tagline: brand.tagline,
    },
    palette,
    roles,
    codeTheme: buildCodeTheme({ roles, palette, light }),
    seriesColors: buildSeriesColors({ roles }),
    emailTheme: buildEmailTheme({ roles, palette }),
    logoPaths: buildLogoPaths({ source }),
    typography: buildTypography({ brand }),
    radii: brand.radii,
    elevation: buildElevation({ brand }),
    chamfer: buildChamfer({ brand }),
    motion: { durations: brand.motion.durations, easing: brand.motion.easing },
    contrastPairs: resolveContrastPairs({ brand, palette }),
  }
}

import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export function INCLUDE_ALPHA(def: string): Param {
  return {
    name: "includeAlpha",
    description: [
      new Text({
        es: "Añade un valor alpha al color generado",
        en: "Adds an alpha value to the generated color",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.BOOLEAN],
    default: def,
  }
}

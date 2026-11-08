import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const COMMON_PARAMS: Param[] = [
  {
    name: "width",
    description: [new Text({ es: "Ancho de la imagen en píxeles", en: "Image width in pixels" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "height",
    description: [new Text({ es: "Altura de la imagen en píxeles", en: "Image height in pixels" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
]

import { COMMON_TYPES, InlineCode, Param, Text } from "@chacajs/content-model"
import { COMMON_PARAMS } from "./common-params"

const { EXT, ZIP_PARAM, SEPARATE, INDENT } = COMMON_PARAMS

const LINE_WIDTH: Param = {
  name: "lineWidth",
  description: [
    new Text({
      es: "Máxima longitud que puede tener cada línea de código",
      en: "Maximum length that each line of code can have",
    }),
  ],
  params: [],
  types: [COMMON_TYPES.NUMBER],
  default: "80",
  required: false,
}

const SORT_KEYS: Param = {
  name: "sortKeys",
  description: [
    new Text({ es: "Si es ", en: "If " }),
    new InlineCode("true"),
    new Text({
      es: " se ordenarán las cabeceras en orden alfabético. Si se define como una función esta se utilizará para ordenar las cabeceras",
      en: " the headers will be sorted alphabetically. If defined as a function this will be used to sort the headers",
    }),
  ],
  params: [],
  required: false,
  default: "false",
  types: ["(a, b) => number", COMMON_TYPES.BOOLEAN],
}

export const YAML_PARAMS = { LINE_WIDTH, SORT_KEYS, EXT: EXT("yaml"), ZIP_PARAM, SEPARATE, INDENT }

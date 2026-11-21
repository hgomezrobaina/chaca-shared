import { COMMON_PARAMS } from "./common-params"

const { DECLARATION_ONLY, EXT, ZIP_PARAM, SEPARATE, INDENT, SKIP_INVALID } = COMMON_PARAMS

const DECLARATION = DECLARATION_ONLY({
  es: "Solo serán definidas las interfaces de los objetos creados",
  en: "Only the interfaces of the created objects will be defined",
})

export const TS_PARAMS = {
  DECLARATION,
  SEPARATE,
  ZIP_PARAM,
  EXT: EXT("typescript"),
  INDENT,
  SKIP_INVALID,
}

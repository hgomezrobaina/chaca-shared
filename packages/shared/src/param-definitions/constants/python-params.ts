import { COMMON_PARAMS } from "./common-params"

const { DECLARATION_ONLY, EXT, INDENT, SEPARATE, SKIP_INVALID, ZIP_PARAM } = COMMON_PARAMS

const DECLARATION = DECLARATION_ONLY({
  es: "Solo serán declaradas las clases de cada objeto",
  en: "Only the classes of each object will be declared",
})

export const PYTHON_PARAMS = {
  DECLARATION,
  EXT: EXT("python"),
  ZIP_PARAM,
  INDENT,
  SEPARATE,
  SKIP_INVALID,
}

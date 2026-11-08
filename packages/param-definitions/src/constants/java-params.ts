import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"
import { COMMON_PARAMS } from "./common-params"

const { DECLARATION_ONLY, ZIP_PARAM, SKIP_INVALID, INDENT, EXT } = COMMON_PARAMS

const DECLARATION = DECLARATION_ONLY({
  es: "No será creado el archivo Main.java, solo los archivos con las clases de cada objeto encontrado",
  en: "The Main.java file will not be created, only the files with the classes of each object found",
})

const PACKAGE: Param = {
  name: "package",
  description: [
    new Text({
      es: "Nombre del paquete al que pertenecerán las clases",
      en: "Package name to which the classes will belong",
    }),
  ],
  params: [],
  required: false,
  default: "chaca.data",
  types: [COMMON_TYPES.STRING],
}

export const JAVA_PARAMS = {
  DECLARATION,
  PACKAGE,
  ZIP_PARAM,
  SKIP_INVALID,
  INDENT,
  EXT: EXT("java"),
}

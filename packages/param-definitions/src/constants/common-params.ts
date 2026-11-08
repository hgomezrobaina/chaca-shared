import {
  COMMON_TYPES,
  InlineCode,
  PageLink,
  Param,
  Text,
  TranslationConfig,
} from "@chacajs/content-model"
import { DATASET_PAGE, SCHEMA_PAGE } from "./doc-links"

const ZIP_PARAM: Param = {
  name: "zip",
  required: false,
  description: [
    new Text({
      es: "Indica si los archivos creados se comprimirán en un archivo ",
      en: "Indicates if the created files will be compressed into a ",
    }),
    new InlineCode("zip"),
    new Text({
      es: ". El archivo tendrá como nombre el definido en la propiedad ",
      en: " file. The file will have the name defined in the ",
    }),
    new InlineCode("filename"),
    new Text({ es: "", en: " property" }),
  ],
  params: [],
  types: [COMMON_TYPES.BOOLEAN],
  default: "false",
}

const INDENT: Param = {
  name: "indent",
  required: false,
  description: [
    new Text({
      es: "Tamaño de indentación a utilizar (en espacios)",
      en: "Indentation size to use (in spaces)",
    }),
  ],
  default: "3",
  params: [],
  types: [COMMON_TYPES.NUMBER],
}

const SEPARATE: Param = {
  name: "separate",
  description: [
    new Text({ es: "Los datos de cada ", en: "The data for each " }),
    new PageLink({ target: SCHEMA_PAGE, text: [new Text({ es: "schema", en: "schema" })] }),
    new Text({ es: " del ", en: " of the " }),
    new PageLink({ target: DATASET_PAGE, text: [new Text({ es: "dataset", en: "dataset" })] }),
    new Text({
      es: " van a ser definidos en archivos separados.",
      en: " will be defined in separate files.",
    }),
  ],
  params: [],
  required: false,
  default: "false",
  types: [COMMON_TYPES.BOOLEAN],
}

const DECLARATION_ONLY: (d: TranslationConfig<string>) => Param = (
  d: TranslationConfig<string>,
) => {
  return {
    name: "declarationOnly",
    description: [new Text(d)],
    params: [],
    required: false,
    default: "false",
    types: [COMMON_TYPES.BOOLEAN],
  }
}

const SKIP_INVALID: Param = {
  name: "skipInvalid",
  description: [
    new Text({
      es: "Los tipos de dato que no pueden ser exportados no serán considerados. En caso de que sea ",
      en: "Data types that cannot be exported will not be considered. If ",
    }),
    new InlineCode("false"),
    new Text({ es: " se lanzará una excepción", en: " an exception will be thrown" }),
  ],
  params: [],
  required: false,
  default: "false",
  types: [COMMON_TYPES.BOOLEAN],
}

function EXT(ext: string): Param {
  return {
    name: "ext",
    description: [
      new Text({ es: "Configuración del formato de archivo", en: "File format configuration" }),
    ],
    types: [`'${ext}'`],
    params: [],
    required: true,
  }
}

export const COMMON_PARAMS = { ZIP_PARAM, EXT, SKIP_INVALID, DECLARATION_ONLY, SEPARATE, INDENT }

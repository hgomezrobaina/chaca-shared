import { COMMON_TYPES, InlineCode, Param, Text } from "@chacajs/content-model"
import { COMMON_PARAMS } from "./common-params"

export function sqlParams(format: string) {
  const { DECLARATION_ONLY, EXT, ZIP_PARAM, INDENT, SKIP_INVALID } = COMMON_PARAMS

  const DECLARATION = DECLARATION_ONLY({
    es: "Solo serán definidas las tablas de cada objeto encontrado",
    en: "Only the tables for each object found will be defined",
  })

  const GENERATE_IDS: Param = {
    name: "generateIds",
    description: [
      new Text({
        es: "Genera de forma automática una columna ",
        en: "Automatically generates a sequential ",
      }),
      new InlineCode("id"),
      new Text({
        es: " secuencial para las tablas a las que no se les ha definido una ",
        en: " column for tables that have not been defined with a ",
      }),
      new InlineCode("PRIMARY KEY"),
    ],
    params: [],
    required: false,
    default: "true",
    types: [COMMON_TYPES.BOOLEAN],
  }

  const UNIQUES: Param = {
    name: "uniques",
    description: [
      new Text({
        es: "Arreglo con la ruta de los campos que tendrán la etiqueta ",
        en: "Array that contains the field paths that will have the ",
      }),
      new InlineCode("UNIQUE"),
      new Text({ es: " en la definición de tablas", en: " tag in the table definition" }),
    ],
    default: "[]",
    params: [],
    required: false,
    types: [COMMON_TYPES.ARRAY_STRING],
  }

  const NULLS: Param = {
    name: "nulls",
    description: [
      new Text({
        es: "Arreglo con la ruta de los campos que no tendrán la etiqueta ",
        en: "Array that containts the field paths that will not have the ",
      }),
      new InlineCode("NOT NULL"),
      new Text({ es: " en la definición de tablas", en: " tag in the table definition" }),
    ],
    default: "[]",
    params: [],
    required: false,
    types: [COMMON_TYPES.ARRAY_STRING],
  }

  const KEYS: Param = {
    name: "keys",
    description: [
      new Text({
        es: "Arreglo con la ruta de los campos que tendrán la etiqueta ",
        en: "Array that contains the field paths that will have the label ",
      }),
      new InlineCode("PRIMARY KEY"),
      new Text({ es: " en la definición de tablas", en: " in the table definition" }),
    ],
    default: "[]",
    params: [],
    required: false,
    types: [COMMON_TYPES.ARRAY_STRING],
  }

  const REFS: Param = {
    name: "refs",
    description: [
      new Text({
        es: "Columnas que serán definidas como ",
        en: "Columns that will be defined as ",
      }),
      new InlineCode("FOREIGN KEY"),
    ],
    params: [
      {
        name: "column",
        description: [
          new Text({ es: "Ruta de la columna a modificar", en: "Column path to modify" }),
        ],
        required: true,
        params: [],
        types: [COMMON_TYPES.STRING],
      },
      {
        name: "ref",
        description: [
          new Text({
            es: "Ruta de la columna a la que referencia",
            en: "Column path which refers",
          }),
        ],
        params: [],
        required: true,
        types: [COMMON_TYPES.STRING],
      },
    ],
    required: false,
    default: "[]",
    types: ["RefColumnParser[]"],
  }

  return {
    DECLARATION,
    GENERATE_IDS,
    EXT: EXT(format),
    ZIP_PARAM,
    INDENT,
    SKIP_INVALID,
    UNIQUES,
    NULLS,
    KEYS,
    REFS,
  }
}

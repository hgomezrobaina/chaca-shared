import { CommonType, InlineNode, Param, Text } from "@chacajs/content-model"
import { COMMON_PARAMS } from "./common-params"

const { ZIP_PARAM, EXT } = COMMON_PARAMS

const EXPAND_NESTED_OBJECTS: Param = {
  name: "expandNestedObjects",
  required: false,
  default: "true",
  types: [CommonType.Boolean],
  description: [
    new Text({
      es: "Las propiedades de los objetos anidados deben ser convertidos en columnas CSV",
      en: "Nested object properties must be converted to CSV columns",
    }),
  ],
  params: [],
}

const UNWIND_ARRAYS: Param = {
  name: "unwindArrays",
  description: [
    new Text({
      es: "Cada objeto del arreglo será descompuesto en una línea dentro del CSV",
      en: "Each object in the array will be broken down into a line inside the CSV",
    }),
  ],
  params: [],
  required: false,
  types: [CommonType.Boolean],
  default: "false",
}

const SORT_HEADER: Param = {
  name: "sortHeader",
  description: [
    new Text({
      es: "Organizar las cabeceras de las columnas en orden alfabético",
      en: "Organize column headers in alphabetical order",
    }),
  ],
  params: [],
  required: false,
  types: [CommonType.Boolean],
  default: "false",
}

const EXPAND_ARRAY_OBJECTS: Param = {
  name: "expandArrayObjects",
  default: "false",
  types: [CommonType.Boolean],
  params: [],
  description: [
    new Text({
      es: "Las propiedades de los objetos anidados dentro de un arreglo deben ser convertidos en columnas CSV",
      en: "Properties of objects nested within an array must be converted to CSV columns",
    }),
  ],
  required: false,
}

const TRIM_FIELDS_DESC: InlineNode[] = [
  new Text({
    es: "Elimina los espacios en blanco al inicio y al final de los valores de los campos",
    en: "Remove leading and trailing whitespace from field values",
  }),
]

const TRIM_HEADERS_DESC: InlineNode[] = [
  new Text({
    es: "Elimina los espacios en blanco al inicio y al final de las cabeceras de las columnas",
    en: "Remove leading and trailing whitespace from column headers",
  }),
]

const EXCLUDE_KEYS: Param = {
  name: "excludeKeys",
  description: [
    new Text({
      es: "Campos que van a ser eliminados del resultado final",
      en: "Fields to be removed from the final result",
    }),
  ],
  params: [],
  required: false,
  default: "[]",
  types: [CommonType.ArrayString],
}

const TRIM: Param = {
  name: "trim",
  types: ["TrimProps"],
  description: [
    new Text({
      es: "Configuración para la eliminación de espacios en cabeceras y valores",
      en: "Removing spaces in headers and values configuration",
    }),
  ],
  params: [
    {
      description: TRIM_FIELDS_DESC,
      name: "field",
      types: [CommonType.Boolean],
      default: "false",
      params: [],
      required: false,
    },
    {
      description: TRIM_HEADERS_DESC,
      name: "header",
      types: [CommonType.Boolean],
      default: "false",
      params: [],
      required: false,
    },
  ],
  required: false,
}

const DELIMITERS: Param = {
  name: "delimiters",
  types: ["Delimiters"],
  description: [
    new Text({
      es: "Configuración de los caracteres que delimitan los valores del CSV",
      en: "Configuration of characters that delimit CSV values",
    }),
  ],
  params: [
    {
      name: "field",
      description: [
        new Text({
          es: "Delimitador para cada valor de una columna",
          en: "Delimiter for each value in a column",
        }),
      ],
      params: [],
      required: false,
      default: "','",
      types: [CommonType.String],
    },
    {
      name: "eol",
      description: [
        new Text({
          es: "Delimitador que se ubica al final de cada fila",
          en: "Delimiter that is placed at the end of each row",
        }),
      ],
      params: [],
      required: false,
      default: "\\n",
      types: [CommonType.String],
    },
    {
      name: "wrap",
      description: [
        new Text({
          es: "Envuelve los valores del delimitador de elección",
          en: "Wraps the values of the choice delimiter",
        }),
      ],
      params: [],
      required: false,
      default: '"',
      types: [CommonType.String],
    },
  ],
  required: false,
}

const PARSE_VALUE: Param = {
  name: "parseValue",
  description: [
    new Text({
      es: "Función que transforma los valores a formato CSV",
      en: "Function that transforms values into CSV format",
    }),
  ],
  params: [],
  required: false,
  types: ["(value: any, defaultParser: (v: any) => string) => string"],
}

const KEYS: Param = {
  name: "keys",
  description: [
    new Text({
      es: "Llaves que serán transformadas en el resultado final",
      en: "Keys that will be transformed into the final result",
    }),
  ],
  params: [
    {
      name: "field",
      description: [new Text({ es: "Ruta del campo", en: "Field route" })],
      params: [],
      required: true,
      types: [CommonType.String],
    },
    {
      name: "title",
      description: [
        new Text({
          es: "Nombre de la cabecera que tendrá en CSV",
          en: "Name of the header that will be in CSV",
        }),
      ],
      params: [],
      required: true,
      types: [CommonType.String],
    },
  ],
  required: false,
  types: ["KeyConverter[]"],
  default: "[]",
}

export const CSV_PARAMS = {
  EXPAND_ARRAY_OBJECTS,
  UNWIND_ARRAYS,
  SORT_HEADER,
  EXPAND_NESTED_OBJECTS,
  TRIM_FIELDS_DESC,
  TRIM_HEADERS_DESC,
  ZIP_PARAM,
  EXT: EXT("csv"),
  KEYS,
  PARSE_VALUE,
  DELIMITERS,
  TRIM,
  EXCLUDE_KEYS,
}

import { COMMON_TYPES, InlineCode, PageLink, Param, Text } from "@chacajs/content-model"
import { NULL_FIELDS, ARRAY_FIELDS } from "../core/pages/concepts/schema-field"
import { EXPORT_FORMATS } from "./export-formats"
import { SCHEMA, SCHEMA_FIELD } from "../core/pages/concepts/concepts-section"
import { KEY } from "../core/pages/field-types/field-types-section"
import { TYPE } from "../core/pages/api/domain/field-type"

const COUNT_PARAM: Param = {
  name: "count",
  description: [
    new Text({ es: "Cantidad de documentos a crear", en: "Count of documents to create" }),
  ],
  params: [],
  required: true,
  types: [COMMON_TYPES.NUMBER],
}

const FILENAME_PARAM: Param = {
  name: "filename",
  description: [new Text({ es: "Nombre del archivo a generar", en: "Name of the generated file" })],
  params: [],
  required: true,
  types: [COMMON_TYPES.STRING],
}

const FORMAT_PARAM: Param = {
  name: "format",
  description: [
    new Text({
      es: "Formato de archivo al que se transpilarán los datos generados",
      en: "File format which the generated data will be transpiled",
    }),
  ],
  params: [],
  required: true,
  types: EXPORT_FORMATS,
}

const COMMON_PARAMS_LIST: Param[] = [
  {
    name: "isArray",
    description: [
      new Text({
        es: "El valor a retornar para el campo definido será en forma de arreglo. ",
        en: "The field type returned value will be an array. ",
      }),
      new PageLink({
        target: () => SCHEMA_FIELD,
        anchor: () => ARRAY_FIELDS,
        text: [
          new Text({
            es: "Leer más sobre los campos en forma de arreglo",
            en: "Read more about array fields",
          }),
        ],
      }),
      new Text({ es: ".", en: "." }),
    ],
    params: [
      {
        name: "min",
        description: [
          new Text({
            es: "Cantidad mínima de valores que van a generarse en el arreglo",
            en: "Minimum count of values to be generated in the array",
          }),
        ],
        params: [],
        types: [COMMON_TYPES.NUMBER],
        required: false,
        default: "0",
      },
      {
        name: "max",
        description: [
          new Text({
            es: "Cantidad máxima de valores que van a generarse en el arreglo",
            en: "Maximum count of values to be generated in the array",
          }),
        ],
        params: [],
        types: [COMMON_TYPES.NUMBER],
        required: false,
        default: "10",
      },
    ],
    required: false,
    types: [COMMON_TYPES.NUMBER, "{ min: number, max: number }", COMMON_TYPES.BOOLEAN],
  },
  {
    name: "possibleNull",
    description: [
      new Text({
        es: "Probabilidad de que al generar un documento el campo tenga valor ",
        en: "Probability that the field has a ",
      }),
      new InlineCode("null"),
      new Text({ es: ". ", en: " value. " }),
      new PageLink({
        target: () => SCHEMA_FIELD,
        anchor: () => NULL_FIELDS,
        text: [
          new Text({ es: "Leer más sobre los campos nulos", en: "Read more about null fields" }),
        ],
      }),
      new Text({ es: ".", en: "." }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.BOOLEAN, COMMON_TYPES.NUMBER],
  },
]

const IS_KEY_PARAM: Param = {
  name: "isKey",
  description: [
    new Text({ es: "El campo será considerado un ", en: "The field will be considered as a " }),
    new PageLink({ target: () => KEY, text: [new Text({ es: "campo key", en: "key field" })] }),
    new Text({ es: " dentro del ", en: " inside the " }),
    new PageLink({ target: () => SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
  ],
  params: [],
  types: [COMMON_TYPES.BOOLEAN],
  required: false,
  default: "false",
}

export const API_PARAMS = {
  TYPE,
  COMMON_PARAMS: COMMON_PARAMS_LIST,
  COUNT_PARAM,
  FILENAME_PARAM,
  FORMAT_PARAM,
  IS_KEY_PARAM,
}

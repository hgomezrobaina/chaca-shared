import { COMMON_TYPES, InlineCode, Param, ParamsTable, Text } from "@chacajs/content-model"
import { FIELD_PARAM_DESCRIPTION, UNIQUE_PARAM_DESCRIPTION } from "../../../../constants/ref-params"

const where = "RefFieldWhere = (props: RefFieldWhereProps) => boolean | Promise<boolean>"

const params: Param[] = [
  {
    name: "field",
    description: FIELD_PARAM_DESCRIPTION,
    params: [],
    required: true,
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "config",
    description: [
      new Text({
        es: "Configuración para la búsqueda del campo referenciado",
        en: "Configuration for searching the referenced field",
      }),
    ],
    params: [
      {
        name: "unique",
        description: UNIQUE_PARAM_DESCRIPTION,
        required: false,
        params: [],
        types: [COMMON_TYPES.BOOLEAN],
        default: "false",
      },
      {
        name: "where",
        description: [
          new Text({
            es: "Función para filtrar los documentos del schema referenciado. Se ejecuta para cada documento del schema referenciado",
            en: "Function to filter the documents of the referenced schema. It is executed for each document of the referenced schema",
          }),
        ],
        params: [],
        required: false,
        types: [where],
      },
      {
        name: "nullOnEmpty",
        description: [
          new Text({ es: "Se devolverá ", en: "A " }),
          new InlineCode("null"),
          new Text({
            es: " como resultado en caso de que no existan documentos a referenciar. En caso de que sea definido como ",
            en: " value will be returned if there are no documents to reference. If it is defined as ",
          }),
          new InlineCode("false"),
          new Text({
            es: " al no existir posibles referencias se lanzará la excepción ",
            en: " if there are no possible references, the exception ",
          }),
          new InlineCode("NotEnoughValuesForRefError"),
          new Text({ es: "", en: " will be thrown" }),
        ],
        params: [],
        required: false,
        default: "false",
        types: [],
      },
    ],
    required: false,
    types: ["RefFieldConfig"],
  },
]

export const REF_PARAMS_BLOCK = new ParamsTable(params)

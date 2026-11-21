import { CommonType, InlineCode, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "route",
    description: [
      new Text({
        es: "Ruta del campo del cual se quieren obtener los valores. Esta ruta indica la profundidad en la que se encuentra el campo separando los nombres por ",
        en: "Field path from which you want to get the values. This path indicates the field location, separating the names by ",
      }),
      new InlineCode("."),
      new Text({ es: ". Por ejemplo: ", en: ". For example: " }),
      new InlineCode("User.id"),
    ],
    params: [],
    required: true,
    types: [CommonType.String],
  },
  {
    name: "config",
    description: [
      new Text({
        es: "Configuración para la búsqueda de valores",
        en: "Search values configuration",
      }),
    ],
    params: [
      {
        name: "where",
        required: false,
        description: [
          new Text({
            es: "Función que se ejecuta para todos los documentos generados del schema. Esta recibe un objeto con todos los campos del schema generados y devuelve un ",
            en: "Function that is executed for all documents generated from the schema. This receives an object with all the fields of the generated schema and returns a ",
          }),
          new InlineCode("boolean"),
          new Text({
            es: " que indica si el documento cumple las condiciones para extraer el valor. Similar a ",
            en: " that indicates if the document satisfies the conditions to extract the value. Similar to ",
          }),
          new InlineCode("Array.filter"),
        ],
        params: [],
        types: ["GetStoreWhere = (fields: any) => boolean"],
      },
    ],
    required: false,
    types: ["GetStoreConfig"],
  },
]

export const GET_PARAMS_BLOCK = new ParamsTable(params)

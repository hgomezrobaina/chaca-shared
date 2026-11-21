import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "schemas",
    description: [
      new Text({
        es: "Configuración de todos los schemas del dataset",
        en: "Dataset schemas configuration",
      }),
    ],
    params: [
      {
        name: "name",
        description: [
          new Text({
            es: "Nombre del schema dentro del dataset",
            en: "Schema name inside the dataset",
          }),
        ],
        params: [],
        required: true,
        types: [CommonType.String],
      },
      {
        name: "schema",
        description: [new Text({ es: "Definición del schema", en: "Schema definition" })],
        params: [],
        required: true,
        types: ["Schema"],
      },
      {
        name: "documents",
        description: [
          new Text({
            es: "Cantidad de documentos a generar",
            en: "Count of documents to generate",
          }),
        ],
        params: [],
        required: true,
        types: [CommonType.Number, "DatasetSchemaCountFunction"],
      },
    ],
    required: true,
    types: ["DatasetSchema[]"],
  },
]

export const DATASET_PARAMS_BLOCK = new ParamsTable(params)

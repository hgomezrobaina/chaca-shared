import { Bold, COMMON_TYPES, PageLink, Param, Text } from "@chacajs/content-model"
import { CliParamsBuilder } from "../../../../helpers/cli-params-builder"
import { DATASET } from "../../concepts/concepts-section"

export const COMMAND_EXPORT_PARAMS: Param[] = [
  {
    name: "config",
    description: [
      new Text({
        es: "Ubicación del archivo de configuración",
        en: "Configuration file location",
      }),
    ],
    params: [],
    required: true,
    types: [COMMON_TYPES.STRING],
    alias: "c",
  },
  {
    name: "filename",
    description: [
      new Text({ es: "Nombre del archivo a generar", en: "Name of the file to generate" }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
    default: "'data'",
    alias: "n",
  },
  {
    name: "output",
    description: [
      new Text({
        es: "Ruta de la carpeta donde se ubicarán los archivos creados",
        en: "Path of the folder where the created files will be located",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
    default: "''",
    alias: "o",
  },
  {
    name: "count",
    description: [
      new Text({
        es: "Cantidad de documentos a generar. ",
        en: "Count of documents to generate. ",
      }),
      new Bold([
        new Text({
          es: "En caso de que se exporte un ",
          en: "If a ",
        }),
        new PageLink({ target: () => DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " este paámetro no se tendrá en cuenta",
          en: " is exported, this parameter will not be taken",
        }),
      ]),
    ],
    params: [],
    required: false,
    default: "50",
    types: [COMMON_TYPES.NUMBER],
  },
]

export const EXPORT_PARAMS_BLOCK = CliParamsBuilder.build(COMMAND_EXPORT_PARAMS)

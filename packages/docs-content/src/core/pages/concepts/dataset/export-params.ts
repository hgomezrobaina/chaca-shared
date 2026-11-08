import { COMMON_TYPES, Param, ParamsTable, Text } from "@chacajs/content-model"

const params: Param[] = [
  {
    name: "config",
    description: [
      new Text({
        es: "Configuración del archivo a exportar",
        en: "Generated file configuration",
      }),
    ],
    params: [
      {
        name: "filename",
        description: [
          new Text({ es: "Nombre del archivo a exportar", en: "Name of the file to export" }),
        ],
        params: [],
        required: true,
        types: [COMMON_TYPES.STRING],
      },
      {
        name: "format",
        description: [
          new Text({ es: "Formato de los archivos a exportar", en: "Format of files to export" }),
        ],
        params: [],
        required: true,
        types: ["ExportFormat"],
      },
      {
        name: "location",
        description: [
          new Text({
            es: "Carpeta de destino de los archivos a exportar",
            en: "Destination folder for export files",
          }),
        ],
        params: [],
        required: true,
        types: [COMMON_TYPES.STRING],
      },
      {
        name: "verbose",
        required: false,
        default: "false",
        params: [],
        description: [
          new Text({
            es: "Mostrar en consola el progreso de creación del dataset",
            en: "Show dataset creation progress in console",
          }),
        ],
        types: [COMMON_TYPES.BOOLEAN],
      },
    ],
    required: true,
    types: ["FileConfig"],
  },
]

export const EXPORT_PARAMS_BLOCK = new ParamsTable(params)

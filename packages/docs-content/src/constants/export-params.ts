import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"
import { EXPORT_FORMATS } from "./export-formats"

export const DUMP_CONFIG_PARAM: Param = {
  name: "config",
  description: [new Text({ es: "Opciones para exportar el archivo", en: "Export file options" })],
  params: [
    {
      name: "filename",
      description: [
        new Text({
          es: "Nombre que tendrá el archivo a generar. Solo se tendrá en cuenta en caso de que se genere un solo archivo",
          en: "Name of the file to be generated. It will only be taken if a single file is generated.",
        }),
      ],
      params: [],
      required: true,
      types: [COMMON_TYPES.STRING],
    },
    {
      name: "format",
      description: [
        new Text({ es: "Configuración del formato de archivo", en: "File format settings" }),
      ],
      params: [],
      required: true,
      types: EXPORT_FORMATS,
    },
  ],
  types: ["DumpConfig"],
  required: true,
}

export const FILE_CONFIG_PARAM: Param = {
  name: "config",
  description: [
    new Text({ es: "Opciones para exportar el archivo", en: "Options for exporting the file" }),
  ],
  params: [
    {
      name: "filename",
      description: [
        new Text({
          es: "Nombre del archivo a exportar. Solo se tendrá en cuenta si es generado solamente un archivo",
          en: "Name of the file to export. This will only be taken if only one file is generated",
        }),
      ],
      params: [],
      required: true,
      types: [COMMON_TYPES.STRING],
    },
    {
      name: "location",
      params: [],
      required: true,
      description: [new Text({ es: "Carpeta de destino", en: "Destination folder" })],
      types: [COMMON_TYPES.STRING],
    },
    {
      name: "format",
      description: [
        new Text({ es: "Configuración del formato de archivo", en: "File format configuration" }),
      ],
      params: [],
      required: true,
      types: EXPORT_FORMATS,
    },
  ],
  types: ["FileConfig"],
  required: true,
}

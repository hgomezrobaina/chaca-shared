import { Information, InformationType, Paragraph, Text } from "../../../../../content-model"

export const FORMAT_TIP_BLOCK = new Information({
  type: InformationType.Tip,
  title: { es: "Configuración de formatos", en: "Format configuration" },
  blocks: [
    new Paragraph([
      new Text({
        es: "Cada formato de archivo tiene sus propios parámetros de configuración. Revisa la documentación de cada uno de ellos para conocerlos.",
        en: "Each file format has its own configuration parameters. Check the documentation of each one to learn about them.",
      }),
    ]),
  ],
})

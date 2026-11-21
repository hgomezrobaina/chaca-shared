import { InlineCode, Paragraph, Text } from "../../../../content-model"

interface ExportHeaderProps {
  extension: string
  format: string
}

/** Párrafo con el que abre la página de cada formato de exportación. */
export class ExportHeaderBuilder {
  static build({ extension, format }: ExportHeaderProps): Paragraph {
    return new Paragraph([
      new Text({
        es: "Para exportar datos en archivos con extensión ",
        en: "To export data to files with the ",
      }),
      new InlineCode(extension),
      new Text({ es: " se puede definir ", en: " extension, you can set " }),
      new InlineCode(format),
      new Text({ es: " en la propiedad ", en: " in the " }),
      new InlineCode("format"),
      new Text({
        es: " o puede configurar un objeto con los siguientes parámetros.",
        en: " property or configure an object with the following parameters.",
      }),
    ])
  }
}

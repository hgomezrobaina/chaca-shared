import {
  BulletList,
  DocBlock,
  DocImage,
  Figure,
  InlineCode,
  ListEntry,
  Localized,
  Paragraph,
  Text,
} from "@chacajs/content-model"
import { WebParam } from "@chacajs/param-definitions"

interface FormatSectionProps {
  /** El nombre del formato tal como aparece en el selector del formulario: "Csv", "Json"… */
  format: string
  image: DocImage
  params: WebParam[]
}

/**
 * Construye el cuerpo de la sección de un formato del post de parámetros de exportación: la frase
 * de entrada, la captura del formulario y la lista de sus parámetros.
 *
 * No incluye el encabezado: cada post lo coloca él mismo delante de este cuerpo, con el resto de
 * sus `Heading`, igual que hace cualquier página de la documentación con sus bloques de datos.
 */
export class FormatSectionBuilder {
  static build({ format, image, params }: FormatSectionProps): DocBlock[] {
    const intro = new Paragraph([
      new Text({
        en: "In the form for exporting the generated data, when selecting ",
        es: "En el formulario para exportar los datos generados al seleccionar como formato de archivo ",
      }),
      new InlineCode(format),
      new Text({
        en: " as the file format, the following configuration parameters appear.",
        es: " aparecen los siguientes parámetros de configuración.",
      }),
    ])

    const list = new BulletList(
      params.map((param) => {
        return new ListEntry({
          nodes: [
            new Localized({
              en: [
                new InlineCode(param.title.en),
                new Text({ en: ": ", es: ": " }),
                ...param.description,
              ],
              es: [
                new InlineCode(param.title.es),
                new Text({ en: ": ", es: ": " }),
                ...param.description,
              ],
            }),
          ],
        })
      }),
    )

    return [intro, new Figure({ image: image }), list]
  }
}

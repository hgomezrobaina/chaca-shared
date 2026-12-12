import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DEFINITION_BLOCK } from "./overview/definition"
import { EXAMPLE_CODE_BLOCK } from "./overview/example-code"
import { EXAMPLE_RESULT_BLOCK } from "./overview/example-result"
import { EXPORT_PARAMS_BLOCK } from "./overview/export-params"
import { FORMATS_LIST } from "../shared/formats-list"
import { FORMAT_TIP_BLOCK } from "./overview/format-tip"
import { TRANSFORM_DEFINITION_BLOCK } from "./overview/transform-definition"
import { TRANSFORM_EXAMPLE_BLOCK } from "./overview/transform-example"
import { TRANSFORM_PARAMS_BLOCK } from "./overview/transform-params"

export const EXPORT_TITLE = new Heading({
  level: HeadingLevel.Two,
  id: "export",
  title: { en: "chaca.export", es: "chaca.export" },
  code: true,
})
export const TRANSFORM_TITLE = new Heading({
  level: HeadingLevel.Two,
  id: "transform",
  title: { en: "chaca.transform", es: "chaca.transform" },
  code: true,
})

export class OverviewPage extends DocPage {
  constructor() {
    super({
      slug: "overview",
      title: { en: "Overview", es: "Introducción" },
      description: {
        es: "Aprende a exportar y transformar datos a diferentes formatos de archivo (json, csv, yaml, sql, python, typescript, javascript) utilizando Chaca",
        en: "Learn how to export and transform data to different file formats (json, csv, yaml, sql, python, typescript, javascript) using Chaca",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Chaca provee la posibilidad de exportar y transformar datos en diferentes formatos utilizando el método ",
          en: "Chaca provides the ability to export and transform data in different formats using the ",
        }),
        new InlineCode("chaca.export"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("chaca.transform"),
        new Text({ es: ".", en: " methods." }),
      ]),
      new Paragraph([
        new Text({
          es: "Los siguientes formatos están disponibles para exportar datos:",
          en: "The following formats are available for exporting data:",
        }),
      ]),
      FORMATS_LIST,
      EXPORT_TITLE,
      new Paragraph([
        new Text({
          es: "Este método constituye un método asíncrono el cual devuelve un arreglo con la ruta de todos los archivos creados.",
          en: "This method is an asynchronous method which returns an array with the path of all files created.",
        }),
      ]),
      DEFINITION_BLOCK,
      EXPORT_PARAMS_BLOCK,
      FORMAT_TIP_BLOCK,
      new Paragraph([
        new Text({
          es: "A continuación se muestra el resultado de exportar los siguientes datos en los formatos disponibles.",
          en: "Below we show the result of exporting the following data in the available formats.",
        }),
      ]),
      EXAMPLE_CODE_BLOCK,
      EXAMPLE_RESULT_BLOCK,
      TRANSFORM_TITLE,
      new Paragraph([
        new Text({
          es: "Este método transpila datos pasados como parámetro a cualquiera de los formatos definidos. Devuelve como resultado un arreglo de objetos donde se almacena en cada uno de estos el nombre del archivo creado y el código generado.",
          en: "This method transpiles data passed as a parameter to any of the defined formats. It returns an array of objects where the name of the created file and the generated code are stored.",
        }),
      ]),
      new Information({
        type: InformationType.Tip,
        title: { es: "Utilidad", en: "Utility" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Se puede utilizar este método para transpilar los datos a un formato específico sin necesidad de crear los archivos de forma física.",
              en: "This method can be used to transpile data into a specific format without having to physically create the files.",
            }),
          ]),
        ],
      }),
      TRANSFORM_DEFINITION_BLOCK,
      TRANSFORM_PARAMS_BLOCK,
      FORMAT_TIP_BLOCK,
      TRANSFORM_EXAMPLE_BLOCK,
    ])
  }
}

export const OVERVIEW = new OverviewPage()

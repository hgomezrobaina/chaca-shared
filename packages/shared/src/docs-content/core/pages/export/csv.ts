import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import {
  CodeLanguage,
  DocContent,
  Information,
  InformationType,
  Paragraph,
  Text,
} from "../../../../content-model"
import { CSV_PARAMS_BLOCK } from "./csv/csv-params"
import { DEFINITION_BLOCK } from "./csv/definition"
import { ExportHeaderBuilder } from "./export-header-builder"

export class CsvPage extends DocPage {
  constructor() {
    super({
      slug: "csv",
      title: { en: "CSV", es: "CSV" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato CSV y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to CSV format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "csv", format: "csv" }),
      CSV_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "¿Qué se puede exportar?", en: "What can be exported?" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Este formato solo puede recibir como dato a exportar un arreglo de objetos",
              en: "This format can only receive an array of objects as data to export",
            }),
          ]),
        ],
      }),
      new DatasetSample({ format: "csv", language: CodeLanguage.Css }),
    ])
  }
}

export const CSV = new CsvPage()

import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import { CodeLanguage, DocContent } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./ts/definition"
import { TS_PARAMS_BLOCK } from "./ts/ts-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class TypescriptPage extends DocPage {
  constructor() {
    super({
      slug: "typescript",
      title: { en: "Typescript", es: "Typescript" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Typescript y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Typescript format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "ts", format: "typescript" }),
      TS_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new DatasetSample({ format: "typescript", language: CodeLanguage.Typescript }),
    ])
  }
}

export const TYPESCRIPT = new TypescriptPage()

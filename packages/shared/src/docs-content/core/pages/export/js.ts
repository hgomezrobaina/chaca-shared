import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import { CodeLanguage, DocContent } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./js/definition"
import { JS_PARAMS_BLOCK } from "./js/js-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class JavascriptPage extends DocPage {
  constructor() {
    super({
      slug: "javascript",
      title: { en: "Javascript", es: "Javascript" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Javascript y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Javascript format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "js", format: "javascript" }),
      JS_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new DatasetSample({ format: "javascript", language: CodeLanguage.Javascript }),
    ])
  }
}

export const JS = new JavascriptPage()

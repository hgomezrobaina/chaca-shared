import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import { CodeLanguage, DocContent } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./python/definition"
import { PYTHON_PARAMS_BLOCK } from "./python/python-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class PythonPage extends DocPage {
  constructor() {
    super({
      slug: "python",
      title: { en: "Python", es: "Python" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Python y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Python format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "py", format: "python" }),
      PYTHON_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new DatasetSample({ format: "python", language: CodeLanguage.Python }),
    ])
  }
}

export const PYTHON = new PythonPage()

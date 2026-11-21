import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import { CodeLanguage, DocContent } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./java/definition"
import { JAVA_PARAMS_BLOCK } from "./java/java-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class JavaPage extends DocPage {
  constructor() {
    super({
      slug: "java",
      title: { en: "Java", es: "Java" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Java y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Java format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "java", format: "java" }),
      JAVA_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new DatasetSample({ format: "java", language: CodeLanguage.Typescript }),
    ])
  }
}

export const JAVA = new JavaPage()

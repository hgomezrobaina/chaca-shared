import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import { CodeLanguage, DocContent } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./json/definition"
import { JSON_PARAMS_BLOCK } from "./json/json-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class JsonPage extends DocPage {
  constructor() {
    super({
      slug: "json",
      title: { en: "Json", es: "Json" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Json y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Json format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "json", format: "json" }),
      JSON_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new DatasetSample({ format: "json", language: CodeLanguage.Json }),
    ])
  }
}

export const JSON = new JsonPage()

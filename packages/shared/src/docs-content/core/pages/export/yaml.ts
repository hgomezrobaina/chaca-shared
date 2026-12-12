import { DocPage } from "../../base/doc-page"
import {
  CodeLanguage,
  DocContent,
  Information,
  InformationType,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DatasetSample } from "../../content/dataset-sample"
import { DEFINITION_BLOCK } from "./yaml/definition"
import { YAML_PARAMS_BLOCK } from "./yaml/yaml-params"
import { ExportHeaderBuilder } from "./export-header-builder"

export class YamlPage extends DocPage {
  constructor() {
    super({
      slug: "yaml",
      title: { en: "Yaml", es: "Yaml" },
      description: {
        es: "Aprende acerca de cómo exportar datos generados en Chaca a formato Yaml y sus posibles configuraciones",
        en: "Learn how to export data generated in Chaca to Yaml format and its possible configurations",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "yml", format: "yaml" }),
      YAML_PARAMS_BLOCK,
      DEFINITION_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "¿Qué se puede exportar?", en: "What can be exported?" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si intentas exportar datos que sean expresiones regulares o funciones estos no serán tenidos en cuenta para crear el archivo.",
              en: "If you try to export data that are regular expressions or functions, these will not be exported.",
            }),
          ]),
        ],
      }),
      new DatasetSample({ format: "yaml", language: CodeLanguage.Yaml }),
    ])
  }
}

export const YAML = new YamlPage()

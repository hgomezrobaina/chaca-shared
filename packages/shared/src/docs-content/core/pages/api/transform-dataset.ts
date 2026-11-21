import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Heading,
  HeadingLevel,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { API_ROUTE_BLOCK } from "./transform-dataset/api-route"
import { BODY_BLOCK } from "./transform-dataset/body"
import { buildExample } from "./transform-dataset/example"
import { STRUCTURE_BLOCK } from "./transform-dataset/structure"
import { TRY_BLOCK } from "./transform-dataset/try"
import { DATASET, SCHEMA } from "../concepts/concepts-section"

export const BODY = new Heading({
  level: HeadingLevel.Two,
  id: "body",
  title: { en: "Body", es: "Cuerpo de la petición" },
})
export const EXAMPLE = new Heading({
  level: HeadingLevel.Two,
  id: "example",
  title: { en: "Example", es: "Ejemplo" },
})

export class TransformDatasetPage extends DocPage {
  constructor() {
    super({
      slug: "transform-dataset",
      title: { en: "Transform Dataset", es: "Transform Dataset" },
      description: {
        es: "Aprende a utilizar la ruta /dataset/transform de nuestra API REST para generar y transformar datos de un dataset en formato json, csv, sql, entre otros",
        en: "Learn how to use the /dataset/transform route of our REST API to generate and transform data from a dataset in json, csv, sql, and other formats.",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      API_ROUTE_BLOCK,
      new Paragraph([
        new Text({
          es: "Esta ruta permite transformar datos generados de un ",
          en: "This route allows you to transform data generated from a ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " en cualquiera de los formatos definidos. Esta ruta devuelve como resultado un arreglo con la información de cada archivo creado. Cada objeto del arreglo tendría la siguiente estructura.",
          en: " into any of the defined formats. This route returns an array with the information of each created file. Each object in the array would have the following structure.",
        }),
      ]),
      STRUCTURE_BLOCK,
      BODY,
      new Paragraph([
        new Text({
          es: "En el cuerpo de la petición se deben definir los siguientes parámetros.",
          en: "The following parameters must be defined on the request body.",
        }),
      ]),
      BODY_BLOCK,
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "En el siguiente ejemplo se muestra como se generaría un ",
          en: "The following example shows how a ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: " que contiene los ", en: " containing the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("Product"),
        new Text({
          es: " y su posterior transpilación a formato ",
          en: " would be generated and then transpiled to ",
        }),
        new InlineCode("json"),
        new Text({ es: ".", en: " format." }),
      ]),
      buildExample(context.urls),
      TRY_BLOCK,
    ])
  }
}

export const TRANSFORM_DATASET = new TransformDatasetPage()

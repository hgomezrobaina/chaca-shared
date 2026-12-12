import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
import { ApiEndpoint } from "../../content/api-endpoint"
import {
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { buildExample } from "./dataset/example"
import { PARAMS_BLOCK } from "./dataset/params"
import { TRY_BLOCK } from "./dataset/try"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { HttpMethod } from "../../../constants/http-method"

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

export class DatasetPage extends DocPage {
  constructor() {
    super({
      slug: "dataset",
      title: { en: "Dataset", es: "Dataset" },
      description: {
        es: "Aprende sobre la ruta /dataset de nuestra API REST para generar datos a través de la definición de un dataset",
        en: "Learn about the /dataset route of our REST API to generate data with a dataset definition",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      new ApiEndpoint({ method: HttpMethod.Post, url: "dataset" }),
      new Paragraph([
        new Text({
          es: "Esta ruta permite generar datos de un ",
          en: "This route allows you to generate data from a ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: " definido en el ", en: " defined in the " }),
        new InlineCode("body"),
        new Text({ es: " de la petición.", en: " of the request." }),
      ]),
      BODY,
      new Paragraph([
        new Text({
          es: "El cuerpo de la petición lleva un objeto ",
          en: "The request body carries a ",
        }),
        new InlineCode("schemas"),
        new Text({
          es: " donde en cada propiedad se define el ",
          en: " object where each property defines the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " y la cantidad de documentos a generar. De cada ",
          en: " and the number of documents to be generated. The following parameters are defined for each ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " se definen los siguientes parámetros.", en: "." }),
      ]),
      new Information({
        type: InformationType.Tip,
        title: { es: "Nombres de schemas", en: "Schema names" },
        blocks: [
          new Paragraph([
            new Text({ es: "El nombre de cada ", en: "The name of each " }),
            new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
            new Text({
              es: " será el valor de la propiedad donde fue declarado.",
              en: " will be the value of the property where it was declared.",
            }),
          ]),
        ],
      }),
      PARAMS_BLOCK,
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "En el siguiente ejemplo se muestra como se generaría un ",
          en: "The following example shows how generate a ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: " que contiene los ", en: " containing the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("Product"),
      ]),
      buildExample(context.urls),
      TRY_BLOCK,
    ])
  }
}

export const API_DATASET = new DatasetPage()

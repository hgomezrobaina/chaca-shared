import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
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
import { API_ROUTE_BLOCK } from "./schema-array/api-route"
import { buildExample } from "./schema-array/example"
import { QUERY_PARAMS_BLOCK } from "./schema-array/query-params"
import { TRY_BLOCK } from "./schema-array/try"
import { BODY as SCHEMA_OBJECT_BODY, SCHEMA_OBJECT } from "./schema-object"
import { SCHEMA } from "../concepts/concepts-section"

export const PARAMS = new Heading({
  level: HeadingLevel.Two,
  id: "params",
  title: { es: "Parámetros", en: "Query params" },
})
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

export class SchemaArrayPage extends DocPage {
  constructor() {
    super({
      slug: "schema-array",
      title: { en: "Schema Array", es: "Schema Array" },
      description: {
        es: "Aprende sobre la ruta /schema de nuestra API REST para generar un arreglo de datos a través de la definición de un schema",
        en: "Learn about the /schema route of our REST API to generate a data array with a schema definition",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      API_ROUTE_BLOCK,
      new Paragraph([
        new Text({
          es: "Esta ruta permite crear un arreglo de documentos al definir un ",
          en: "This route allows you to create an array of documents by defining a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " en el ", en: " on the request " }),
        new InlineCode("body"),
        new Text({
          es: " de la petición y especificando la cantidad de documentos con el parámetro ",
          en: " and specifying the number of documents with the ",
        }),
        new InlineCode("count"),
        new Text({ es: ".", en: " parameter." }),
      ]),
      PARAMS,
      QUERY_PARAMS_BLOCK,
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "La cantidad de documentos a generar no puede superar los ",
              en: "The number of documents to be generated cannot exceed ",
            }),
            new InlineCode("1000"),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      BODY,
      new Paragraph([
        new Text({ es: "En el cuerpo de esta petición debe definirse el ", en: "The " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " a través del cual se generarán los documentos, dentro de la propiedad ",
          en: " through which the documents will be generated must be defined on the request body, inside the ",
        }),
        new InlineCode("schema"),
        new Text({
          es: ". La propiedad opcional ",
          en: " property. The optional ",
        }),
        new InlineCode("seed"),
        new Text({
          es: " hace reproducible la respuesta.",
          en: " property makes the response reproducible.",
        }),
      ]),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({ es: "La definición de un ", en: "The definition of a " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " y sus campos para esta ruta mantiene las reglas que fueron explicadas en la ruta ",
              en: " and its fields for this route maintains the rules that were explained in the route ",
            }),
            new PageLink({
              target: SCHEMA_OBJECT,
              anchor: SCHEMA_OBJECT_BODY,
              text: [new Text({ es: "/schema", en: "/schema" })],
            }),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "En el siguiente ejemplo se expondrá como pueden generarse ",
          en: "The following example will show how ",
        }),
        new InlineCode("10"),
        new Text({ es: " documentos del ", en: " documents can be generated from the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Movie"),
        new Text({ es: ".", en: "." }),
      ]),
      buildExample(context.urls),
      TRY_BLOCK,
    ])
  }
}

export const SCHEMA_ARRAY = new SchemaArrayPage()

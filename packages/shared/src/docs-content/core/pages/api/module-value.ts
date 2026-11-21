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
import { API_ROUTE_BLOCK } from "./module-value/api-route"
import { buildExample } from "./module-value/example"
import { QUERY_PARAMS_BLOCK } from "./module-value/query-params"
import { TRY_BLOCK } from "./module-value/try"
import { OVERVIEW } from "../modules/modules-section"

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

export class ModuleValuePage extends DocPage {
  constructor() {
    super({
      slug: "module-value",
      title: { en: "Module Value", es: "Module Value" },
      description: {
        es: "Aprende sobre la ruta /module de nuestra API REST para generar valores de los módulos definidos en Chaca",
        en: "Learn about the /module route of our REST API to generate values from modules defined in Chaca",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      API_ROUTE_BLOCK,
      new Paragraph([
        new Text({
          es: "Esta ruta permite generar valores de los ",
          en: "This route allows generating values from the ",
        }),
        new PageLink({ target: OVERVIEW, text: [new Text({ es: "módulos", en: "modules" })] }),
        new Text({
          es: " predifinidos en la librería. El valor generado puede ser modificado a través de parámetros que son recibidos en el ",
          en: " predefined in the library. The generated value can be modified through parameters that are received in the ",
        }),
        new InlineCode("body"),
        new Text({ es: " de la petición.", en: " of the request." }),
      ]),
      PARAMS,
      QUERY_PARAMS_BLOCK,
      BODY,
      new Paragraph([
        new Text({ es: "Cada ", en: "Each " }),
        new PageLink({ target: OVERVIEW, text: [new Text({ es: "módulo", en: "module" })] }),
        new Text({
          es: " puede tener (o no) parámetros que pueden modificar el valor a generar. Estos parámetros son recibidos en forma de un objeto que se envía a través del ",
          en: " may or may not have parameters that can modify the value to be generated. These parameters are received as an object that is sent through the ",
        }),
        new InlineCode("body"),
        new Text({ es: " de la petición ", en: " of the " }),
        new InlineCode("POST"),
        new Text({ es: ".", en: " request." }),
      ]),
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "Para este ejemplo se expondrán distintas formas para generar un valor del ",
          en: "For this example, different ways to generate a value from the ",
        }),
        new PageLink({ target: OVERVIEW, text: [new Text({ es: "módulo", en: "module" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("internet.email"),
        new Text({ es: ".", en: " will be shown." }),
      ]),
      buildExample(context.urls),
      TRY_BLOCK,
    ])
  }
}

export const MODULE_VALUE = new ModuleValuePage()

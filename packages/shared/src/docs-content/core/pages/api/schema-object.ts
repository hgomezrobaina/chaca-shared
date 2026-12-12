import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
import {
  BulletList,
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  ListEntry,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { API_ROUTE_BLOCK } from "./schema-object/api-route"
import { BODY_BLOCK } from "./schema-object/body"
import { ENUM_PARAMS_BLOCK } from "./schema-object/enum-params"
import { buildExample } from "./schema-object/example"
import { FIELDS_LIST_BLOCK } from "./schema-object/fields-list"
import { MODULE_PARAMS_BLOCK } from "./schema-object/module-params"
import { PICK_PARAMS_BLOCK } from "./schema-object/pick-params"
import { PROBABILITY_PARAMS_BLOCK } from "./schema-object/probability-params"
import { REF_PARAMS_BLOCK } from "./schema-object/ref-params"
import { SCHEMA_PARAMS_BLOCK } from "./schema-object/schema-params"
import { SEQUENCE_PARAMS_BLOCK } from "./schema-object/sequence-params"
import { SEQUENTIAL_PARAMS_BLOCK } from "./schema-object/sequential-params"
import { TRY_BLOCK } from "./schema-object/try"
import { OVERVIEW } from "../modules/modules-section"
import { API_ID } from "../modules/overview"
import { SCHEMA } from "../concepts/concepts-section"
import { NESTED_SCHEMA as CONCEPT_NESTED_SCHEMA } from "../concepts/schema"
import { CUSTOM } from "../field-types/field-types-section"

export const BODY = new Heading({
  level: HeadingLevel.Two,
  id: "body",
  title: { en: "Body", es: "Cuerpo de la petición" },
})
export const AVAILABLE_FIELDS = new Heading({
  level: HeadingLevel.Three,
  id: "available-fields",
  title: { es: "Tipos de campo disponibles", en: "Available field types" },
})
export const ENUM = new Heading({
  level: HeadingLevel.Three,
  id: "enum",
  title: { en: "Enum", es: "Enum" },
})
export const PICK = new Heading({
  level: HeadingLevel.Three,
  id: "pick",
  title: { en: "Pick", es: "Pick" },
})
export const PROBABILITY = new Heading({
  level: HeadingLevel.Three,
  id: "probability",
  title: { en: "Probability", es: "Probability" },
})
export const SEQUENCE = new Heading({
  level: HeadingLevel.Three,
  id: "sequence",
  title: { en: "Sequence", es: "Sequence" },
})
export const SEQUENTIAL = new Heading({
  level: HeadingLevel.Three,
  id: "sequential",
  title: { en: "Sequential", es: "Sequential" },
})
export const MODULE = new Heading({
  level: HeadingLevel.Three,
  id: "module",
  title: { en: "Module", es: "Module" },
})
export const REF = new Heading({
  level: HeadingLevel.Three,
  id: "ref",
  title: { en: "Ref", es: "Ref" },
})
export const NESTED_SCHEMA = new Heading({
  level: HeadingLevel.Three,
  id: "schema",
  title: { en: "Schema", es: "Schema" },
})
export const EXAMPLE = new Heading({
  level: HeadingLevel.Two,
  id: "example",
  title: { en: "Example", es: "Example" },
})

export class SchemaObjectPage extends DocPage {
  constructor() {
    super({
      slug: "schema-object",
      title: { en: "Schema Object", es: "Schema Object" },
      description: {
        es: "Aprende acerca de cómo utilizar la ruta /schema de nuestra API REST para generar un objeto de datos a través de la definición de un schema",
        en: "Learn how to use the /schema route of our REST API to generate a data object with a schema definition",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      API_ROUTE_BLOCK,
      new Paragraph([
        new Text({
          es: "Esta ruta permite generar un documento a partir de la definición de un ",
          en: "This route allows you to generate a document from the definition of a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " que es pasado en el ", en: " that is passed on the request " }),
        new InlineCode("body"),
        new Text({ es: " de la petición.", en: "." }),
      ]),
      BODY,
      new Paragraph([
        new Text({
          es: "El cuerpo de la petición es un objeto con la propiedad ",
          en: "The request body is an object with the ",
        }),
        new InlineCode("schema"),
        new Text({
          es: ", que contiene la definición del ",
          en: " property, which holds the definition of the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: ", y la propiedad opcional ",
          en: ", and the optional ",
        }),
        new InlineCode("seed"),
        new Text({
          es: ": con la misma semilla se obtiene siempre la misma respuesta. La definición de los campos difiere un poco a la forma en la que son definidos al usar la librería.",
          en: " property: the same seed always gives the same response. The fields definition differs slightly from the way they are defined when using the library.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Por ejemplo, de la siguiente forma se definiría un ",
          en: "For example, the next request would define a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Movie"),
        new Text({
          es: " que contenga la información de una película.",
          en: " containing information about a movie.",
        }),
      ]),
      BODY_BLOCK,
      AVAILABLE_FIELDS,
      new Paragraph([
        new Text({
          es: "Primero que nada se debe aclarar para generar datos a través de un ",
          en: "First of all, it should be clarified that in order to generate data through a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " en esta ruta no se encuentran disponibles todos los ",
          en: " in this path not all ",
        }),
        new PageLink({
          target: CUSTOM,
          text: [new Text({ es: "tipos de campo", en: "field types" })],
        }),
        new Text({
          es: " descritos en otras secciones; esto es debido a que la implementación se realiza a través del formato JSON y no con Javascript.",
          en: " described in other sections are available; this is because the implementation is done through the JSON format and not with Javascript.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Los tipos de campo disponibles para definir estos ",
          en: "The field types available to define these ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " son:", en: " are:" }),
      ]),
      FIELDS_LIST_BLOCK,
      new Paragraph([
        new Text({
          es: "A estos se le suman dos tipos de campo existentes solamente para la API: uno para utilizar los ",
          en: "These are joined by two types of fields that exist only for the API: one to use the ",
        }),
        new PageLink({
          target: OVERVIEW,
          text: [new Text({ es: "módulos predefinidos", en: "predefined modules" })],
        }),
        new Text({
          es: " de la librería y otro para definir ",
          en: " of the library and another to define ",
        }),
        new PageLink({
          target: SCHEMA,
          anchor: CONCEPT_NESTED_SCHEMA,
          text: [new Text({ es: "schemas anidados", en: "nested schemas" })],
        }),
        new Text({ es: ".", en: "." }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new PageLink({
              target: SCHEMA_OBJECT,
              anchor: NESTED_SCHEMA,
              text: [new Text({ es: "Nested schema", en: "Nested schema" })],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new PageLink({
              target: SCHEMA_OBJECT,
              anchor: MODULE,
              text: [new Text({ es: "Module", en: "Module" })],
            }),
          ],
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Todos estos campos poseen formas distintas de definirse dentro del ",
          en: "All of these fields have different ways of being defined inside the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: ". A continuación se mostrarán los parámetros necesarios para configurar cada uno de estos campos.",
          en: ". Below are the parameters needed to configure each of these fields.",
        }),
      ]),
      new Information({
        type: InformationType.Tip,
        title: { es: "Acerca de los parámetros", en: "About parameters" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si deseas informarte más acerca de los parámetros de cada tipo de campo puedes revisar la documentación de cada uno.",
              en: "If you want to learn more about the parameters of each type of field, you can review the documentation for each one.",
            }),
          ]),
        ],
      }),
      ENUM,
      ENUM_PARAMS_BLOCK,
      PICK,
      PICK_PARAMS_BLOCK,
      PROBABILITY,
      PROBABILITY_PARAMS_BLOCK,
      SEQUENCE,
      SEQUENCE_PARAMS_BLOCK,
      SEQUENTIAL,
      SEQUENTIAL_PARAMS_BLOCK,
      MODULE,
      MODULE_PARAMS_BLOCK,
      REF,
      REF_PARAMS_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "Api id", en: "Api id" },
        blocks: [
          new Paragraph([
            new Localized({
              es: [
                new Literal("Nótese que aunque en la mayoría de ocasiones el "),
                new PageLink({ target: OVERVIEW, anchor: API_ID, text: [new Literal("api id")] }),
                new Literal(" de un "),
                new PageLink({ target: OVERVIEW, text: [new Literal("módulo")] }),
                new Literal(
                  " es igual al nombre de su método dentro de la librería de Chaca, esto no se cumple para todos los casos, por lo que se debe revisar bien la documentación de cada ",
                ),
                new PageLink({ target: OVERVIEW, text: [new Literal("módulo")] }),
                new Literal(" que se quiera utilizar para saber específicamente cuál es su "),
                new PageLink({ target: OVERVIEW, anchor: API_ID, text: [new Literal("api id")] }),
                new Literal("."),
              ],
              en: [
                new Literal("Note that although in most cases the "),
                new PageLink({ target: OVERVIEW, text: [new Literal("module")] }),
                new Literal(" "),
                new PageLink({ target: OVERVIEW, anchor: API_ID, text: [new Literal("api id")] }),
                new Literal(
                  " is equal to the name of its method within the Chaca library, this is not true for all cases, so you should carefully review the documentation for each ",
                ),
                new PageLink({ target: OVERVIEW, text: [new Literal("module")] }),
                new Literal(" that you want to use to know specifically the "),
                new PageLink({ target: OVERVIEW, anchor: API_ID, text: [new Literal("api id")] }),
                new Literal("."),
              ],
            }),
          ]),
        ],
      }),
      NESTED_SCHEMA,
      SCHEMA_PARAMS_BLOCK,
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "Para este ejemplo se expondrán distintas formas en las que se puede generar un objeto de datos a partir del ",
          en: "This example will show different ways in which a data object can be generated from the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Movie"),
        new Text({ es: " descrito anteriormente.", en: " described before." }),
      ]),
      buildExample(context.urls),
      TRY_BLOCK,
    ])
  }
}

export const SCHEMA_OBJECT = new SchemaObjectPage()

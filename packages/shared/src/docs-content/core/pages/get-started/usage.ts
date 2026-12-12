import { DocPage } from "../../base/doc-page"
import {
  Bold,
  BulletList,
  DocContent,
  DocImage,
  Figure,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  ListEntry,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import {
  ALTERNATIVE_USER_AND_POST_DEFINITION_BLOCK,
  USER_AND_POST_DEFINITION_BLOCK,
} from "./usage/user-and-post-definition"
import { EXPORT_EXAMPLE_CODE_BLOCK } from "./usage/export-example-code"
import { GENERATE_VALUE_API_BLOCK } from "./usage/generate-value-api"
import { GENERATE_VALUE_CODE_BLOCK } from "./usage/generate-value-code"
import { IMPORT_CODE_BLOCK } from "./usage/import-code"
import { TRANSFORM_EXAMPLE_CODE_BLOCK } from "./usage/transform-example-code"
import { USER_DATA_EXAMPLE_BLOCK } from "./usage/user-data-example"
import { USER_SCHEMA_CODE_BLOCK } from "./usage/user-schema-code"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { IMAGE, INTERNET } from "../modules/modules-section"
import { OVERVIEW } from "../export/export-section"
import { REF, SEQUENCE } from "../field-types/field-types-section"
import { DOCS_IMAGE } from "../../../constants/image"

export const MODULE_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "module-value",
  title: { es: "Generar valores de un módulo", en: "Generate module values" },
})
export const SCHEMA_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "schema-data",
  title: { es: "Generar datos de un schema", en: "Generate schema data" },
})
export const RELATIONAL_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "relational-data",
  title: { es: "Generar datos relacionales", en: "Generate relational data" },
})
export const EXPORT_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "export-data",
  title: { es: "Exportar datos", en: "Export data" },
})
export const TRANSFORM_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "transform-data",
  title: { es: "Transformar datos", en: "Transform data" },
})

export class UsagePage extends DocPage {
  constructor() {
    super({
      slug: "usage",
      title: { en: "Usage", es: "Uso" },
      description: {
        es: "Aprende a crear y exportar grandes cantidades de datos mock relacionales con el SDK de Chaca para Nodejs",
        en: "Learn how to create and export large amounts of relational mock data with the Nodejs Chaca SDK",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Ahora observemos las funcionalidades de Chaca aplicada a casos de uso reales. De todas formas, eres bienvenido a plantear otros casos de uso para poder aportar más ejemplos. Para utilizar Chaca solo es necesario importar ",
          en: "Now let's take a look at Chaca’s features applied to real-world use cases. You are also welcome to suggest other use cases to provide more examples. To use Chaca, you only need to import ",
        }),
        new InlineCode("chaca"),
        new Text({ es: " o ", en: " or " }),
        new InlineCode("modules"),
        new Text({ es: "", en: "." }),
      ]),
      IMPORT_CODE_BLOCK,
      MODULE_DATA,
      new Paragraph([
        new Text({
          es: "El caso de uso más simple es la generación de valores de los ",
          en: "The simplest use case is generating values from the ",
        }),
        new InlineCode("modules"),
        new Text({ es: " definidos en la librería", en: " defined in the library." }),
      ]),
      GENERATE_VALUE_CODE_BLOCK,
      new Paragraph([
        new Text({
          es: "Si deseas generar valores de un módulo desde una aplicación web sin necesidad de instalar la librería se pueden generar a través de una petición HTTP.",
          en: "If you want to generate values from a module in a web application without installing the library, they can be generated through an HTTP request.",
        }),
      ]),
      GENERATE_VALUE_API_BLOCK,
      SCHEMA_DATA,
      new Paragraph([
        new Text({
          es: "Aparte de valores simples y primitivos, Chaca provee la forma de crear objetos complejos de datos más parecidos a la información existente en aplicaciones reales. Esto se hace a través de la definición de ",
          en: "In addition to simple and primitive values, Chaca provides a way to create complex data objects more similar to the information found in real-world applications. This is done by defining ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " con campos personalizables.", en: " with customizable fields." }),
      ]),
      new Paragraph([
        new Text({
          es: "Para este ejemplo se definirá un ",
          en: "For this example, we will define a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({
          es: " similar a la información guardada de un usuario en una aplicación.",
          en: " similar to the information stored for a user in an application.",
        }),
      ]),
      USER_SCHEMA_CODE_BLOCK,
      new Paragraph([
        new Text({
          es: "En este caso se puede observar como el ",
          en: "In this case, we can see how the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " tiene:", en: " has:" }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new InlineCode("id"),
            new Text({ es: " valor numérico secuencial. ", en: " — sequential numeric value. " }),
            new PageLink({
              target: SEQUENCE,
              text: [
                new Text({
                  es: "Leer sobre los campos sequence",
                  en: "Read about sequence fields",
                }),
              ],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("username"),
            new Text({
              es: " nombre de usuario utilizando el módulo ",
              en: " — username using the ",
            }),
            new PageLink({
              target: INTERNET,
              text: [new Text({ es: "internet.username", en: "internet.username" })],
            }),
            new Text({ es: "", en: " module." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("image"),
            new Text({
              es: " url de la imagen de portada del usuario utilizando el módulo ",
              en: " — URL of the user's cover image using the ",
            }),
            new PageLink({
              target: IMAGE,
              text: [new Text({ es: "image.people", en: "image.people" })],
            }),
            new Text({ es: "", en: " module." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("email"),
            new Text({
              es: " correo electrónico del usuario utilizando el módulo ",
              en: " — user's email address using the ",
            }),
            new PageLink({
              target: INTERNET,
              text: [new Text({ es: "internet.email", en: "internet.email" })],
            }),
            new Text({ es: "", en: " module." }),
          ],
        }),
      ]),
      new Paragraph([
        new Text({ es: "Este ", en: "This " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " puede generar información en forma de objetos que tendrán la estructura definida.",
          en: " can generate object-shaped data that follows the defined structure.",
        }),
      ]),
      USER_DATA_EXAMPLE_BLOCK,
      RELATIONAL_DATA,
      new Paragraph([
        new Text({
          es: "En el mundo real la información almacenada y que se utiliza para cualquier tipo de proceso no se limita a valores simples como la generada en el ",
          en: "In the real world, the information stored and used for any type of process is not limited to simple values like those generated in the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({
          es: ", sino que esta información está relacionada, como por ejemplo a través de las relaciones entre tablas en una base de datos ",
          en: ". Instead, this information is often related — for example, through relationships between tables in an ",
        }),
        new InlineCode("SQL"),
        new Text({ es: ".", en: " database." }),
      ]),
      new Paragraph([
        new Text({
          es: "Ubicándonos en el contexto de un Blog, dos entidades muy comunes en este dominio son los ",
          en: "In the context of a blog, two common entities in this domain are ",
        }),
        new Bold([new Text({ es: "usuarios", en: "users" })]),
        new Text({ es: " y ", en: " and " }),
        new Bold([new Text({ es: "posts", en: "posts" })]),
        new Text({
          es: " (siendo usuarios los escritores y posts los artículos escritos por los usuarios). En las bases de datos de sistemas similares estas entidades suelen estar relacionadas a través de una relación uno a muchos, donde un usuario puede escribir varios posts.",
          en: " (with users being the writers and posts being the articles they write). In databases of similar systems, these entities are often related through a one-to-many relationship, where one user can write multiple posts.",
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.USER_POSTS_RELATION) }),
      new Paragraph([
        new Text({
          es: "Para generar datos que respeten esta relación se pueden definir ambos schemas: ",
          en: "To generate data that respects this relationship, you can define both schemas: ",
        }),
        new InlineCode("User"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("Post"),
        new Text({ es: " dentro de un ", en: " inside a " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "Dataset", en: "Dataset" })] }),
        new Text({ es: ", relacionándolos utilizando un ", en: ", linking them using a " }),
        new PageLink({
          target: REF,
          text: [new Text({ es: "campo referencia", en: "reference field" })],
        }),
        new Text({ es: ".", en: "." }),
      ]),
      USER_AND_POST_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "En el ", en: "In the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Post"),
        new Text({ es: " el campo ", en: ", the " }),
        new InlineCode("user_id"),
        new Text({
          es: " elige para cada objeto a crear uno de los ",
          en: " field chooses, for each object created, one of the ",
        }),
        new InlineCode("id"),
        new Text({ es: " de los usuarios creados.", en: " values of the created users." }),
      ]),
      new Information({
        type: InformationType.Tip,
        title: { es: "Otro enfoque de la relación", en: "Another approach to the relationship" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Esta relación también se puede definir de forma inversa donde el usuario almacena un arreglo con los ",
              en: "This relationship can also be defined in reverse, where the user stores an array with the ",
            }),
            new InlineCode("id"),
            new Text({ es: " de los ", en: " values of the " }),
            new InlineCode("posts"),
            new Text({ es: " escritos en el campo posts.", en: " they wrote in the posts field." }),
          ]),
          ALTERNATIVE_USER_AND_POST_DEFINITION_BLOCK,
        ],
      }),
      EXPORT_DATA,
      new Paragraph([
        new Text({
          es: "Una vez se tengan creados los datos a partir de un ",
          en: "Once you have created data from a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " o ", en: " or " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: ", estos pueden ser exportados en diferentes formatos de archivo para ser utilizados en otro momento. ",
          en: ", it can be exported in different file formats for later use. ",
        }),
        new PageLink({
          target: OVERVIEW,
          text: [
            new Text({
              es: "Leer más sobre los métodos de exportación.",
              en: "Read more about export methods.",
            }),
          ],
        }),
      ]),
      EXPORT_EXAMPLE_CODE_BLOCK,
      TRANSFORM_DATA,
      new Paragraph([
        new Text({
          es: "Si se desean transpilar los datos generados a partir de un ",
          en: "If you want to transpile the data generated from a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " o ", en: " or " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: " a la sintaxis de uno de los ", en: "into the syntax of one of the " }),
        new PageLink({
          target: OVERVIEW,
          text: [new Text({ es: "formatos definidos", en: "defined formats" })],
        }),
        new Text({
          es: " sin necesidad de exportarlos de forma física se puede hacer de la siguiente forma.",
          en: "without physically exporting it, you can do so as follows.",
        }),
      ]),
      TRANSFORM_EXAMPLE_CODE_BLOCK,
    ])
  }
}

export const USAGE = new UsagePage()

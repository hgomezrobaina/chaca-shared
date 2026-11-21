import { DocPage } from "../../base/doc-page"
import {
  Bold,
  BulletList,
  DocContent,
  Heading,
  HeadingLevel,
  InlineCode,
  ListEntry,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DEFINITION_BLOCK } from "./schema/definition"
import { EXPORT_PARAMS_BLOCK } from "./schema/export-params"
import { EXPORT_SCHEMA_BLOCK } from "./schema/export-schema"
import { EXPORT_USER_SCHEMA_BLOCK } from "./schema/export-user-schema"
import { FORMATS_LIST } from "../shared/formats-list"
import { GENERATE_CODE_BLOCK } from "./schema/generate-code"
import { NESTED_SCHEMA_EXAMPLE_BLOCK } from "./schema/nested-schema-example"
import { NEW_FIELD_CODE_BLOCK } from "./schema/new-field-code"
import { TRANSFORM_DEFINITION_BLOCK } from "./schema/transform-definition"
import { TRANSFORM_EXAMPLE_BLOCK } from "./schema/transform-example"
import { TRANSFORM_PARAMS_BLOCK } from "./schema/transform-params"
import { USER_DATA_EXAMPLE_BLOCK } from "./schema/user-data-example"
import { USER_SCHEMA_DEFINITION_BLOCK } from "./schema/user-schema-definition"
import { DATATYPE, IMAGE, INTERNET, OVERVIEW } from "../modules/modules-section"
import { CUSTOM, KEY, SEQUENCE } from "../field-types/field-types-section"

export const DEFINITION = new Heading({
  level: HeadingLevel.Two,
  id: "definition",
  title: { es: "Definir un schema", en: "Schema definition" },
})
export const GENERATE_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "generate",
  title: { es: "Generar datos del schema", en: "Generate schema data" },
})
export const EXPORT_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "export",
  title: { es: "Exportar datos del schema", en: "Export schema data" },
})
export const EXAMPLE = new Heading({
  level: HeadingLevel.Three,
  id: "example",
  title: { es: "Ejemplo", en: "Example" },
})
export const TRANSFORM_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "transform",
  title: { es: "Transformar datos del schema", en: "Transform schema data" },
})
export const TRANSFORM_EXAMPLE = new Heading({
  level: HeadingLevel.Three,
  id: "transform-definition",
  title: { es: "Ejemplo", en: "Example" },
})
export const NESTED_SCHEMA = new Heading({
  level: HeadingLevel.Two,
  id: "nested-schema",
  title: { es: "Schemas anidados", en: "Nested schemas" },
})

export class SchemaPage extends DocPage {
  constructor() {
    super({
      slug: "schema",
      title: { en: "Schema", es: "Schema" },
      description: {
        es: "Aprende sobre cómo utilizar los schemas en Chaca para definir las entidades del negocio, permitiendo también generar y exportar datos mock a través de los campos definidos",
        en: "Learn how to use Chaca schemas to define business entities, also allowing you to generate and export mock data through the defined fields",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Chaca provee la capacidad de crear y definir objetos ",
          en: "Chaca provides the ability to create and define ",
        }),
        new Bold([new Text({ es: "mock", en: "mock" })]),
        new Text({
          es: " de datos simulando la definición de una tabla o una colección en una base de datos, esto lo hace utilizando valores primitivos de la librería (conocidos como ",
          en: " data objects simulating the definition of a table or collection on a database, doing this using primitive values from the library (known as ",
        }),
        new PageLink({ target: OVERVIEW, text: [new Text({ es: "modules", en: "modules" })] }),
        new Text({
          es: ") y campos personalizables para simular de forma más realista el cumplimiento de las reglas de negocio en los datos.",
          en: ") and customizable fields to more realistically simulate compliance with data business rules.",
        }),
      ]),
      DEFINITION,
      new Paragraph([
        new Text({ es: "Para definir un ", en: "To define a " }),
        new InlineCode("schema"),
        new Text({
          es: " solo es necesario utilizar el método ",
          en: " you only need to use the ",
        }),
        new InlineCode("chaca.schema"),
        new Text({
          es: " el cual recibe un objeto con los campos que tendrán cada uno de los documentos a generar.",
          en: " method which receives an object with the fields that each of the documents to be generated will have.",
        }),
      ]),
      DEFINITION_BLOCK,
      new Paragraph([
        new Text({
          es: "En el siguiente ejemplo se define un schema ",
          en: "The following example defines an ",
        }),
        new InlineCode("User"),
        new Text({
          es: " con campos que guardan información realista de un usuario.",
          en: " schema with fields that store realistic information about a user.",
        }),
      ]),
      USER_SCHEMA_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "Como se puede ver en este ", en: "As you can see in this " }),
        new InlineCode("schema"),
        new Text({
          es: " se definen los siguientes campos:",
          en: " the following fields are defined:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new InlineCode("id"),
            new Text({ es: ": ", en: ": " }),
            new PageLink({
              target: SEQUENCE,
              text: [new Text({ es: "valor numérico secuencial", en: "sequential numeric" })],
            }),
            new Text({ es: " y ", en: " and " }),
            new PageLink({ target: KEY, text: [new Text({ es: "llave", en: "key" })] }),
            new Text({ es: " del ", en: " value of the " }),
            new InlineCode("schema"),
            new Text({ es: ".", en: ". " }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("username"),
            new Text({
              es: ": nombre de usuario utilizando el módulo ",
              en: ": username using the module ",
            }),
            new PageLink({
              target: INTERNET,
              text: [new Text({ es: "internet.username", en: "internet.username" })],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("email"),
            new Text({
              es: ": correo electrónico del usuario utilizando el módulo ",
              en: ": user email using the module ",
            }),
            new PageLink({
              target: INTERNET,
              text: [new Text({ es: "internet.email", en: "internet.email" })],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("password"),
            new Text({
              es: ": contraseña del usuario utilizando el módulo ",
              en: ": user's password using the module ",
            }),
            new PageLink({
              target: INTERNET,
              text: [new Text({ es: "internet.password", en: "internet.password" })],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("image"),
            new Text({
              es: ": url de la imagen de portada del usuario utilizando el módulo ",
              en: ": user's cover image url using the module ",
            }),
            new PageLink({
              target: IMAGE,
              text: [new Text({ es: "image.people", en: "image.people" })],
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("age"),
            new Text({
              es: ": edad del usuario utilizando el módulo ",
              en: ": user's age using the module ",
            }),
            new PageLink({
              target: DATATYPE,
              text: [new Text({ es: "datatype.int", en: "datatype.int" })],
            }),
            new Text({
              es: ", limitando los valores a números enteros entre ",
              en: ", limiting values to integers between ",
            }),
            new InlineCode("18"),
            new Text({ es: " y ", en: " and " }),
            new InlineCode("100"),
            new Text({
              es: ", asegurando que el usuario sea mayor de edad",
              en: ", ensuring that the user is on the legal age",
            }),
          ],
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Hasta este momento cada uno de estos campos son generados de forma aleatoria, pero siendo realistas en la mayoría de casos existen campos calculados que dependen de los valores existentes.",
          en: "Until this point each of these fields are generated randomly, but realistically, in most cases there are calculated fields that depend on the existing values.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Para este caso se supone que es necesaria la información que indique si un usuario es considerado joven dentro de la aplicación, siendo el límite de juventud ",
          en: "For this case, it is assumed that information is needed to indicate whether a user is considered young on the application, with the youth limit being ",
        }),
        new InlineCode("35"),
        new Text({ es: " años. Para esto se creará un campo ", en: " years. For this, a field " }),
        new InlineCode("isYoung"),
        new Text({ es: " dentro del ", en: " will be created on the " }),
        new InlineCode("schema"),
        new Text({
          es: " como se observa en el siguiente código.",
          en: " as shown in the following code.",
        }),
      ]),
      NEW_FIELD_CODE_BLOCK,
      new Paragraph([
        new Text({ es: "En este código el campo ", en: "In this code the field " }),
        new InlineCode("isYoung"),
        new Text({ es: " es de tipo ", en: " a " }),
        new PageLink({ target: CUSTOM, text: [new Text({ es: "custom", en: "custom" })] }),
        new Text({ es: " y accede al campo ", en: " field and accesses the field " }),
        new InlineCode("age"),
        new Text({
          es: " para compararlo con el límite definido (35), devolviendo ",
          en: " to compare it with the defined limit (35), returning ",
        }),
        new InlineCode("true"),
        new Text({
          es: " en caso de que sea menor o igual a 35 y ",
          en: " if it is less than or equal to 35 and ",
        }),
        new InlineCode("false"),
        new Text({ es: "en caso contrario.", en: " otherwise." }),
      ]),
      GENERATE_DATA,
      new Paragraph([
        new Text({ es: "Una vez definido el ", en: "Once the " }),
        new InlineCode("schema"),
        new Text({
          es: " se pueden generar objetos de datos que cumplan con los campos y reglas definidas. Se puede generar un objeto o un arreglo de objetos como se ve en el siguiente código.",
          en: " has been defined, data objects can be generated that comply with the defined fields and rules. An object or an array of objects can be generated, as shown in the following code.",
        }),
      ]),
      GENERATE_CODE_BLOCK,
      EXPORT_DATA,
      new Paragraph([
        new Localized({
          es: [
            new Literal("Para generar y exportar los datos de un "),
            new InlineCode("schema"),
            new Literal(" se utiliza el método "),
            new InlineCode("export"),
            new Literal(
              ". Este método crea los archivos con los datos generados en la ruta especificada. Se pueden exportar archivos en cualquiera de los siguientes formatos:",
            ),
          ],
          en: [
            new Literal("The "),
            new InlineCode("export"),
            new Literal(" method is used to generate and export data from a "),
            new InlineCode("schema"),
            new Literal(
              ". This method creates files with the generated data in the specified path. Files can be exported in any of the following formats:",
            ),
          ],
        }),
      ]),
      FORMATS_LIST,
      EXPORT_SCHEMA_BLOCK,
      EXPORT_PARAMS_BLOCK,
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "Para generar y exportar 3 documentos del ",
          en: "To generate and export 3 documents from the User ",
        }),
        new InlineCode("schema"),
        new Text({
          es: " User creado anteriormente se haría de la siguiente forma, guardando los datos en un archivo ",
          en: " created previously, you would do it in the following way, saving the data on a ",
        }),
        new InlineCode("user.json"),
        new Text({ es: " dentro de la carpeta ", en: " file inside the " }),
        new InlineCode("data"),
        new Text({ es: "", en: " folder" }),
      ]),
      EXPORT_USER_SCHEMA_BLOCK,
      new Paragraph([
        new Text({ es: "El archivo ", en: "The " }),
        new InlineCode("user.json"),
        new Text({
          es: " contendrá unos datos similares a los siguientes.",
          en: " file will contain data similar to the next one.",
        }),
      ]),
      USER_DATA_EXAMPLE_BLOCK,
      TRANSFORM_DATA,
      new Paragraph([
        new Localized({
          es: [
            new Literal("Para transformar los datos de un "),
            new InlineCode("Schema"),
            new Literal(" se utiliza el método "),
            new InlineCode("transform"),
            new Literal("."),
          ],
          en: [
            new Literal("The "),
            new InlineCode("transform"),
            new Literal(" method is used to transform the data of a "),
            new InlineCode("schema"),
            new Literal("."),
          ],
        }),
      ]),
      TRANSFORM_DEFINITION_BLOCK,
      TRANSFORM_PARAMS_BLOCK,
      TRANSFORM_EXAMPLE,
      new Paragraph([
        new Text({
          es: "Para transformar 3 documentos del ",
          en: "To transform 3 documents from the User ",
        }),
        new InlineCode("schema"),
        new Text({ es: " User creado anteriormente en formato ", en: " created previously into " }),
        new InlineCode("json"),
        new Text({
          es: " se haría de la siguiente forma.",
          en: " format, it would be done as follows.",
        }),
      ]),
      TRANSFORM_EXAMPLE_BLOCK,
      NESTED_SCHEMA,
      new Paragraph([
        new Text({
          es: "Si se desea que el valor generado para un campo dentro de un documento tenga forma de objeto, Chaca provee la posibilidad de definir un campo como un ",
          en: "If you want the value generated for a field inside a document to be an object, Chaca provides the possibility of defining a field as a ",
        }),
        new InlineCode("schema"),
        new Text({
          es: ". Debido a que los datos se generan de forma recursiva se pueden definir ",
          en: ". Because the data is generated recursively, nested ",
        }),
        new InlineCode("schemas"),
        new Text({
          es: " anidados en cualquier nivel de la definición.",
          en: " can be defined at any level of the definition.",
        }),
      ]),
      NESTED_SCHEMA_EXAMPLE_BLOCK,
    ])
  }
}

export const SCHEMA = new SchemaPage()

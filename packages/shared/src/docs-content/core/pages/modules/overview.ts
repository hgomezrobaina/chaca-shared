import {
  BulletList,
  CodeExample,
  CodeLanguage,
  CodeTab,
  CodeTabs,
  DocContent,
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
import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
import { API_OVERVIEW } from "../api/overview"
import { SCHEMA } from "../concepts/concepts-section"
import { CUSTOM } from "../field-types/field-types-section"
import { ADDRESS } from "./address"
import { ANIMAL } from "./animal"
import { COLOR } from "./color"
import { DATATYPE } from "./datatype"
import { DATE } from "./date"
import { DISTRIBUTION } from "./distribution"
import { FINANCE } from "./finance"
import { ID } from "./id"
import { IMAGE } from "./image"
import { INTERNET } from "./internet"
import { LOREM } from "./lorem"
import { FIRST_NAME, PERSON } from "./person"
import { PHONE } from "./phone"
import { SCIENCE } from "./science"
import { SYSTEM } from "./system"
import { VEHICLE } from "./vehicle"
import { WORD } from "./word"

export const USAGE = new Heading({
  level: HeadingLevel.Two,
  id: "usage",
  title: { es: "Uso", en: "Usage" },
})

export const API_ID = new Heading({
  level: HeadingLevel.Two,
  id: "api-id",
  title: { es: "Api id", en: "Api id" },
})

const USAGE_CODE = `
import { modules } from "chaca"

// generate a value
modules.animal.dog() // "Armant"
`

const USAGE_SCHEMA_CODE = `
import { modules } from "chaca"

const schema = chaca.schema({
    username: () => modules.internet.username()
})
`

const LIBRARY_CODE = `
import { modules } from "chaca"

modules.person.firstName() // "Rodrigo"
`

export class OverviewPage extends DocPage {
  constructor() {
    super({
      slug: "overview",
      title: { en: "Overview", es: "Introducción" },
      description: {
        es: "Aprende acerca de los módulos de Chaca para generar distintos tipos de datos pertenecientes a varios contextos de negocio",
        en: "Learn about Chaca modules to generate different types of data pertaining to several business contexts",
      },
    })
  }

  private get restApi(): PageLink {
    return new PageLink({
      target: API_OVERVIEW,
      text: [new Text({ es: "API REST", en: "REST API" })],
    })
  }

  content({ urls }: DocContext): DocContent {
    const apiModuleCode = `
axios.post("${urls.build("person/first_name")}", {})
    .then(response => {
        response.data // "Amaya"
    })
    .catch(error => {
        console.log(error)
    })
`

    const apiSchemaCode = `
axios.post(
        "${urls.build("schema")}",
        {
            name: {
                type: "module",
                module: "person.first_name"
            }
        }    
    )
    .then(response => {
        response.data // { name: "Jose" }
    })
    .catch(error => {
        console.log(error)
    })
`

    return new DocContent([
      new Paragraph([
        new Text({
          es: "Para generar los datos de cada campo dentro de un ",
          en: "To generate the data for each field inside a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " existen algoritmos generales que ayudan a generar valores para dominios específicos. Por ejemplo: emails, nombres de usuario, valores numéricos, contraseñas, imágenes, entre otros, que resultan difíciles de volver a implementar o buscar cada vez que se quieran utilizar.",
          en: " there are general algorithms that help generate values for specific domains. For example: emails, usernames, numeric values, passwords, images, and others, which are difficult to reimplement or search for every time you want to use them.",
        }),
      ]),

      new Paragraph([
        new Text({
          es: "Para solucionar esto Chaca provee una serie de módulos que consisten en funciones que generan valores pertenecientes a diferentes dominios. Estos módulos están separados en las siguientes secciones:",
          en: "To solve this problem, Chaca provides module functions that generate values belonging to different domains. These modules are separated into the following sections:",
        }),
      ]),

      new BulletList(
        [
          ADDRESS,
          ANIMAL,
          COLOR,
          DATATYPE,
          DATE,
          DISTRIBUTION,
          FINANCE,
          ID,
          IMAGE,
          INTERNET,
          LOREM,
          PERSON,
          PHONE,
          SCIENCE,
          SYSTEM,
          VEHICLE,
          WORD,
        ].map((page) => {
          return new ListEntry({ nodes: [new PageLink({ target: page })] })
        }),
      ),

      USAGE,

      new Paragraph([
        new Text({
          es: "Para usar los módulos de Chaca solo debes importar ",
          en: "To use Chaca modules you just need to import ",
        }),
        new InlineCode("modules"),
        new Text({
          es: " dentro de cualquier archivo y llamar al módulo que desees utilizar.",
          en: " into any file and call the module you want to use.",
        }),
      ]),

      new CodeExample({
        code: USAGE_CODE,
        language: CodeLanguage.Typescript,
        title: { en: "Modules usage", es: "Uso de un módulo" },
      }),

      new Paragraph([
        new Text({
          es: "Estos módulos pueden ser utilizados para definir un campo dentro de un ",
          en: "These modules can be used to define a field inside a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " siendo llamados a través de un ", en: " by being called through a " }),
        new PageLink({
          target: CUSTOM,
          text: [new Text({ es: "campo custom", en: "custom field" })],
        }),
        new Text({ es: ".", en: "." }),
      ]),

      new CodeExample({
        code: USAGE_SCHEMA_CODE,
        language: CodeLanguage.Typescript,
        title: {
          en: "Modules usage on schema definition",
          es: "Uso de módulos en un schema",
        },
      }),

      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Muchas de estas secciones contienen una propiedad ",
              en: "Many of these sections contain a ",
            }),
            new InlineCode("constants"),
            new Text({
              es: " que contiene las constantes utilizadas para generar los valores.",
              en: " property that contains the constants used to generate the values.",
            }),
          ]),
        ],
      }),

      API_ID,

      new Paragraph([
        new Text({
          es: "Para usar los módulos en la librería es solamente importar la variable ",
          en: "To use the modules within the library, you just need to import the variable ",
        }),
        new InlineCode("modules"),
        new Text({
          es: " dentro del archivo necesario. Pero a la hora de utilizar la ",
          en: " into the necessary file. But when you are using the Chaca ",
        }),
        this.restApi,
        new Text({
          es: " de Chaca para generar un valor a través de un módulo la forma difiere por razones obvias.",
          en: " to generate a value through a module, the way it works is different for obvious reasons.",
        }),
      ]),

      new Paragraph([
        new Text({
          es: "Los módulos y secciones dentro de cualquier llamada a la ",
          en: "Modules and sections on any call to the ",
        }),
        this.restApi,
        new Text({
          es: " se identifican a través de un nombre que puede ser distinto del nombre de su método en la librería.",
          en: " are identified by a name that may be different from the name of their method in the library.",
        }),
      ]),

      new Paragraph([
        new Text({
          es: "A continuación se mostrará la diferencia a la hora de generar un valor del módulo ",
          en: "Below we will show the difference between generate a value from the module ",
        }),
        new PageLink({
          target: PERSON,
          anchor: FIRST_NAME,
          text: [new Text({ es: "person.firstName", en: "person.firstName" })],
        }),
        new Text({
          es: " utilizando la librería o utilizando la ",
          en: " using the library and using the ",
        }),
        this.restApi,
        new Text({ es: ".", en: "." }),
      ]),

      new CodeTabs([
        new CodeTab({
          code: LIBRARY_CODE,
          language: CodeLanguage.Typescript,
          title: { en: "Chaca SDK", es: "Chaca SDK" },
        }),
        new CodeTab({
          code: apiModuleCode,
          language: CodeLanguage.Typescript,
          title: { en: "Get module value", es: "Obtener un valor de un módulo" },
        }),
        new CodeTab({
          code: apiSchemaCode,
          language: CodeLanguage.Typescript,
          title: { en: "Get schema object", es: "Obtener un documento a partir de un schema" },
        }),
      ]),

      new Paragraph([
        new Text({ es: "Nótese que el ", en: "Note that the " }),
        new InlineCode("api id"),
        new Text({ es: " de este módulo es ", en: " of this module is " }),
        new InlineCode("first_name"),
        new Text({
          es: ", distinto al nombre de su método en la librería (",
          en: ", which is different from the name of its library method (",
        }),
        new InlineCode("person.firstName"),
        new Text({ es: ").", en: ")." }),
      ]),

      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En la documentación de cada uno de los módulos se puede encontrar su ",
              en: "In the documentation for each of the modules you can find its ",
            }),
            new InlineCode("api id"),
            new Text({
              es: " con la que se identifica dentro de la ",
              en: " with which it is identified inside the ",
            }),
            this.restApi,
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
    ])
  }
}

export const OVERVIEW = new OverviewPage()

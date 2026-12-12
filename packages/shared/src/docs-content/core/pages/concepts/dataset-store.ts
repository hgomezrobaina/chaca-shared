import { DocPage } from "../../base/doc-page"
import {
  Bold,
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
import { CURRENT_DEFINITION_BLOCK } from "./dataset-store/current-definition"
import { GET_DEFINITION_BLOCK } from "./dataset-store/get-definition"
import { GET_EXAMPLE_BLOCK } from "./dataset-store/get-example"
import { GET_PARAMS_BLOCK } from "./dataset-store/get-params"
import { DATASET } from "./dataset"
import { SCHEMA } from "./schema"
import { CUSTOM, REF } from "../field-types/field-types-section"

export const GET_SCHEMA_VALUES = new Heading({
  level: HeadingLevel.Two,
  id: "get-schema-values",
  title: { es: "Obtener valores de un schema", en: "Get schema values" },
})
export const GET_CURRENT_SCHEMA_VALUES = new Heading({
  level: HeadingLevel.Two,
  id: "get-current-schema-docs",
  title: { es: "Obtener documentos del schema actual", en: "Get actual schema documents" },
})

export class DatasetStorePage extends DocPage {
  constructor() {
    super({
      slug: "dataset-store",
      title: { en: "Dataset Store", es: "Dataset Store" },
      description: {
        es: "Aprende sobre cómo se utiliza la clase DatasetStore para obtener datos de los schemas existentes dentro de un dataset",
        en: "Learn how to use the DatasetStore class to get data from existing schemas inside a dataset.",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "En ciertos casos un campo definido de un ",
          en: "In certain cases, a defined field of a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " necesita de información de otros ",
          en: " needs information from other ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " dentro del ", en: " inside the " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " en el que se encuentra para generar su valor. Para solucionar esta problemática los campos ",
          en: " in which it is located to generate its value. To solve this problem, the ",
        }),
        new PageLink({ target: CUSTOM, text: [new Text({ es: "custom", en: "custom" })] }),
        new Text({ es: " y ", en: " and " }),
        new PageLink({ target: REF, text: [new Text({ es: "referencia", en: "reference" })] }),
        new Text({ es: " al igual que todas las configuraciones ", en: " fields as the " }),
        new InlineCode("isArray"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("possibleNull"),
        new Text({ es: " reciben un parámetro ", en: " configurations receive a parameter " }),
        new InlineCode("store"),
        new Text({
          es: " con el cual se puede interactuar con el resto de ",
          en: " with which you can interact with the rest of ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " que se encuentran en el ", en: " that are in the " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      GET_SCHEMA_VALUES,
      new Paragraph([
        new Text({ es: "El método ", en: "The " }),
        new InlineCode("get"),
        new Text({
          es: " permite obtener un arreglo de valores provenientes de un ",
          en: " method allows you to obtain an array of values from a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " definiendo el campo al que se quiere acceder.",
          en: " by defining the field you want to access.",
        }),
      ]),
      GET_DEFINITION_BLOCK,
      GET_PARAMS_BLOCK,
      new Paragraph([
        new Text({ es: "Por ejemplo, si se tiene un ", en: "For example, if you have a " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({
          es: " estas son algunas formas de obtener datos de este ",
          en: " here are some ways to get data from this ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " desde otro que se encuentre en su mismo ",
          en: " from another one that is on the same ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      GET_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Acceder al propio schema", en: "Accessing the schema itself" },
        blocks: [
          new Paragraph([
            new Text({ es: "Si se intenta acceder al ", en: "If you try to access the " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " desde el cual se utiliza la ", en: " from which the " }),
            new InlineCode("store"),
            new Text({
              es: " se lanzará una excepción. Para ello es recomendable que se utilice el método ",
              en: " is used, an exception will be thrown. For this, it is recommended that you use the ",
            }),
            new InlineCode("currentDocuments"),
            new Text({ es: "", en: " method." }),
          ]),
        ],
      }),
      GET_CURRENT_SCHEMA_VALUES,
      new Paragraph([
        new Text({
          es: "En la sección anterior se utilizaba el método ",
          en: "In the previous section, the ",
        }),
        new InlineCode("get"),
        new Text({
          es: " para acceder a datos de otros ",
          en: " method was used to access data from other ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: ", pero existen situaciones en las cuales se quieren utilizar los documentos generados del ",
          en: ", but there are situations in which you want to use the documents generated from the current ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " actual hasta ese momento para generar un nuevo valor.",
          en: " up to that point to generate a new value.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Para solucionar esta situación se debe utilizar el método ",
          en: "To solve this situation, the method ",
        }),
        new InlineCode("currentDocuments"),
        new Text({
          es: " el cual devuelve un arreglo con los documentos creados hasta ese momento, ",
          en: " must be used, which returns an array with the documents created up to that moment, ",
        }),
        new Bold([
          new Text({
            es: "omitiendo el documento que se encuentra creándose en el momento de la iteración",
            en: "omitting the document that is being created at the time of the iteration",
          }),
        ]),
        new Text({ es: ".", en: "." }),
      ]),
      CURRENT_DEFINITION_BLOCK,
      new Information({
        type: InformationType.Tip,
        title: { es: "Utilizar el documento actual", en: "Use the current document" },
        blocks: [
          new Paragraph([
            new Text({ es: "El método ", en: "The " }),
            new InlineCode("currentDocuments"),
            new Text({
              es: " devuelve todos los documentos creados hasta ese momento en el ",
              en: " method returns all documents created up to that point in the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: ", pero omite el documento que se encuentra en proceso de creación, si se quiere acceder a los campos de este se debe utilizar el objeto ",
              en: ", but ignores the document that is currently being created. If you want to access the fields of this document, you must use the ",
            }),
            new InlineCode("currentFields"),
            new Text({ es: ".", en: " object." }),
          ]),
        ],
      }),
    ])
  }
}

export const DATASET_STORE = new DatasetStorePage()

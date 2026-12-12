import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Information,
  InformationType,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DEFINITION_BLOCK } from "./sequential/definition"
import { EXAMPLE_BLOCK } from "./sequential/example"
import { SEQ_PARAMS_BLOCK } from "./sequential/seq-params"
import { SCHEMA } from "../concepts/concepts-section"

export class SequentialPage extends DocPage {
  constructor() {
    super({
      slug: "sequential",
      title: { en: "Sequential", es: "Sequential" },
      description: {
        es: "Aprende a utilizar el campo sequential para asignar una serie de valores de forma secuencial a cada documento",
        en: "Learn how to use the sequential field to assign a series of values sequentially to each document",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Para contextos donde se conoce el valor que debe tener un campo en cada documento a generar se utiliza el método ",
          en: "For contexts where the value that a field should have in each document is known, the ",
        }),
        new InlineCode("sequential"),
        new Text({
          es: " para asignar de forma secuencial un arreglo de valores a cada documento.",
          en: " method is used to sequentially assign an array of values to each document.",
        }),
      ]),
      DEFINITION_BLOCK,
      SEQ_PARAMS_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Valores insuficientes", en: "Insufficient values" },
        blocks: [
          new Paragraph([
            new Text({ es: "Si el parámetro ", en: "If the parameter " }),
            new InlineCode("loop"),
            new Text({ es: " se encuentra en ", en: " is set to " }),
            new InlineCode("false"),
            new Text({
              es: " y se pasa como argumento un arreglo de valores con una longitud menor a la cantidad de documentos a generar se lanzará la excepción ",
              en: " and an array of values length less than the number of documents to be generated passed as an argument, the exception ",
            }),
            new InlineCode("EmptySequentialValuesError"),
            new Text({ es: ".", en: " will be thrown." }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Un caso de uso para estos campos es para la hora de crear ",
          en: "One use case for this field type is when creating ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " que almacenan valores enumerados. Por ejemplo, En el contexto de un Ecommerce podrían ser las tallas de camisetas.",
          en: " that store enumerated values. For example, on a ecommerce context, this could be t-shirt sizes.",
        }),
      ]),
      EXAMPLE_BLOCK,
    ])
  }
}

export const SEQUENTIAL = new SequentialPage()

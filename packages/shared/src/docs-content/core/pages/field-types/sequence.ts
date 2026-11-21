import { DocPage } from "../../base/doc-page"
import { DocContent, PageLink, Paragraph, Text } from "../../../../content-model"
import { DEFINITION_BLOCK } from "./sequence/definition"
import { EXAMPLE_BLOCK } from "./sequence/example"
import { SEQUENCE_PARAMS_BLOCK } from "./sequence/sequence-params"
import { SCHEMA } from "../concepts/concepts-section"

export class SequencePage extends DocPage {
  constructor() {
    super({
      slug: "sequence",
      title: { en: "Sequence", es: "Sequence" },
      description: {
        es: "Aprende a utilizar el campo sequence para generar valores numéricos secuenciales en cada documento de un schema",
        en: "Learn how to use the sequence field to generate sequential numeric values in each schema document",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Este campo genera un número que irá en incremento en cada iteración de la generación del ",
          en: "This field generates a number that will increment on each iteration of the schema generation ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      DEFINITION_BLOCK,
      SEQUENCE_PARAMS_BLOCK,
      new Paragraph([
        new Text({
          es: "El caso de uso más simple para este tipo de campos es asignar identificadores secuenciales a un ",
          en: "The simplest use case for this field type is to assign sequential identifiers to a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      EXAMPLE_BLOCK,
    ])
  }
}

export const SEQUENCE = new SequencePage()

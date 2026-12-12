import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Information,
  InformationType,
  InlineCode,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { ARRAY_ENUM_BLOCK } from "./enum/array-enum"
import { DEFINITION_BLOCK } from "./enum/definition"
import { ENUM_PARAMS_BLOCK } from "./enum/enum-params"
import { EXAMPLE_BLOCK } from "./enum/example"
import { PICK } from "./pick"
import { SCHEMA } from "../concepts/concepts-section"

export class EnumPage extends DocPage {
  constructor() {
    super({
      slug: "enum",
      title: { en: "Enum", es: "Enum" },
      description: {
        es: "Aprende a utilizar el campo enum dentro de schemas para definir campos que tengan valores limitados",
        en: "Learn how to use the enum field in schemas to define fields that have limited values",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Si un campo tiene una cantidad limitada de valores que puede asumir se puede utilizar el campo ",
          en: "If a field value has a limited number of values that it can take, you can use the ",
        }),
        new InlineCode("enum"),
        new Text({
          es: " para definir este tipo de campos. Este recibe un arreglo con todos los valores que puede tomar el campo en cada documento.",
          en: " field to define this field type. It receives an array with all the values that the field can take in each document.",
        }),
      ]),
      DEFINITION_BLOCK,
      ENUM_PARAMS_BLOCK,
      new Paragraph([
        new Localized({
          es: [
            new Literal(
              "Por ejemplo, el estado de un ticket, a diferencia de otros valores como el título o la descripción, es un campo que tiene una limitada cantidad de valores que puede asumir. Para el caso presentado a continuación se definirá este campo en un ",
            ),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Ticket"),
            new Literal(" donde puede asumir los valores: "),
            new InlineCode("Open"),
            new Literal(", "),
            new InlineCode("In progess"),
            new Literal(", "),
            new InlineCode("Pending"),
            new Literal(", "),
            new InlineCode("On hold"),
            new Literal(", "),
            new InlineCode("Resolved"),
            new Literal(", "),
            new InlineCode("Closed"),
            new Literal("."),
          ],
          en: [
            new Literal(
              "For example, a ticket status, unlike other values such as the title or description, is a field that has a limited number of values that it can assume. For the case presented below, this field will be defined on a ",
            ),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Ticket"),
            new Literal(" where it can assume the values: "),
            new InlineCode("Open"),
            new Literal(", "),
            new InlineCode("In progress"),
            new Literal(", "),
            new InlineCode("Pending"),
            new Literal(", "),
            new InlineCode("On hold"),
            new Literal(", "),
            new InlineCode("Resolved"),
            new Literal(", "),
            new InlineCode("Closed"),
            new Literal("."),
          ],
        }),
      ]),
      EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Arreglo vacío", en: "Empty array" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si se pasa un arreglo vacío como parámetro del método ",
              en: "If an empty array is passed as a parameter to the ",
            }),
            new InlineCode("enum"),
            new Text({
              es: " se lanzará un excepción.",
              en: " method, an exception will be thrown.",
            }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Tip,
        title: { es: "Valores repetidos", en: "Repeated values" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si se convierte un campo enum en un campo que devuelva un arreglo de valores definidos hay que tener en cuenta de que pueden existir valores repetidos dentro del arreglo generado.",
              en: "If you convert an enum field into a field that returns an array of defined values, you must take into account that there may be repeated values within the generated array.",
            }),
          ]),
          ARRAY_ENUM_BLOCK,
          new Paragraph([
            new Text({
              es: "Como se puede ver en el ejemplo el resultado tiene un arreglo donde el valor ",
              en: "As you can see in the example, the result has an array where the value ",
            }),
            new InlineCode("Animation"),
            new Text({
              es: " se repite. Si se quiere evitar esta situación es recomendable usar un ",
              en: " is repeated. If you want to avoid this situation, it is advisable to use a ",
            }),
            new PageLink({
              target: PICK,
              text: [new Text({ es: "campo pick", en: "pick field" })],
            }),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
    ])
  }
}

export const ENUM = new EnumPage()

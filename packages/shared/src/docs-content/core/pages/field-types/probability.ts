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
import { COMMON_FUNC_PROPS_BLOCK } from "./common-func-props"
import { DEFINITION_BLOCK } from "./probability/definition"
import { FUNCTION_DEFINITION_BLOCK } from "./probability/function-definition"
import { FUNCTION_EXAMPLE_BLOCK } from "./probability/function-example"
import { PROB_PARAMS_BLOCK } from "./probability/prob-params"
import { VALUE_EXAMPLE_BLOCK } from "./probability/value-example"
import { ENUM } from "./enum"
import { PICK } from "./pick"
import { DATASET } from "../concepts/concepts-section"

export const PROBABILITY_VALUE = new Heading({
  level: HeadingLevel.Two,
  id: "value",
  title: { es: "Valor de probabilidad", en: "Probability value" },
})
export const FUNCTION_VALUE = new Heading({
  level: HeadingLevel.Two,
  id: "function-value",
  title: { es: "Probabilidad a través de funciones", en: "Probability function" },
})

export class ProbabilityPage extends DocPage {
  constructor() {
    super({
      slug: "probability",
      title: { en: "Probability", es: "Probability" },
      description: {
        es: "Aprende a utilizar el campo probability para devolver valores dependiendo su probabilidad de elección",
        en: "Learn how to use the probability field to return values depending on a choice probability",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({ es: "Al utilizar un ", en: "When you use an " }),
        new PageLink({ target: ENUM, text: [new Text({ es: "campo enum", en: "enum field" })] }),
        new Text({ es: " o un ", en: " or a " }),
        new PageLink({ target: PICK, text: [new Text({ es: "campo pick", en: "pick field" })] }),
        new Text({
          es: " todos los valores definidos como posibles tienen la misma posibilidad de ser escogidos. Para los casos en los cuales se quiera priorizar uno o varios valores sobre el resto el método ",
          en: " all values defined as possible have the same chance of being chosen. For cases where you want to prioritize one or more values over the rest, the ",
        }),
        new InlineCode("probability"),
        new Text({ es: " resulta una opción ideal.", en: " method is an ideal choice." }),
      ]),
      DEFINITION_BLOCK,
      PROB_PARAMS_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Excepción", en: "Exception" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En caso de que ocurra cualquier error en la declaración de este tipo de campo se lanzará la excepción ",
              en: "If any error occurs in the declaration of this field type, the exception ",
            }),
            new InlineCode("WrongProbabilityFieldDefinitionError"),
            new Text({ es: ".", en: " will be thrown." }),
          ]),
        ],
      }),
      PROBABILITY_VALUE,
      new Paragraph([
        new Text({
          es: "Para definir una probabilidad de elección a un valor se debe definir un valor numérico flotante que se encuentre entre ",
          en: "To set a choice probability value, you must define a float value between ",
        }),
        new InlineCode("0"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("1"),
        new Text({ es: " en la propiedad ", en: " in the " }),
        new InlineCode("chance"),
        new Text({ es: ". ", en: " property. " }),
        new Bold([
          new Text({ es: "Mientras más cerca de ", en: "Closer the value is to " }),
          new InlineCode("1"),
          new Text({
            es: ", más probabilidades existen de que sea escogido",
            en: ", more likely it is to be chosen.",
          }),
        ]),
        new Text({ es: ".", en: "." }),
      ]),
      VALUE_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En caso de que se defina un valor de probabilidad menor a 0 se asumirá 0 como valor asignado. De forma similar si se define un valor superior a 1 se asumirá 1 como valor de probabilidad.",
              en: "If a probability value less than 0 is defined, 0 will be assumed as the assigned value. Similarly, if a value greater than 1 is defined, 1 will be assumed as the probability value.",
            }),
          ]),
        ],
      }),
      FUNCTION_VALUE,
      new Paragraph([
        new Text({
          es: "El valor de probabilidad no necesariamente debe ser un valor numérico, ya que este valor puede depender del estado actual del documento o del ",
          en: "The probability value does not necessarily have to be a numeric value, because this value may depend on the current state of the document or the ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      FUNCTION_DEFINITION_BLOCK,
      COMMON_FUNC_PROPS_BLOCK,
      new Paragraph([
        new Text({
          es: "Por ejemplo, para asignar el sexo de un usuario con respecto a las publicaciones que ha realizado se puede definir de la siguiente forma.",
          en: "For example, to assign a user's gender based on the posts they have made, you can define it as follows.",
        }),
      ]),
      FUNCTION_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({
          es: "En este ejemplo se filtran todas las publicaciones buscando cuáles pertenecen al usuario. Una vez obtenidas se cuentan cuántas pertenecen a la categoría ",
          en: "In this example, all posts are filtered to find those that belong to the user. Once obtained, the number of posts belonging to the category ",
        }),
        new InlineCode("Beauty"),
        new Text({
          es: ", si esta cantidad supera a ",
          en: " is counted. If this number exceeds ",
        }),
        new InlineCode("3"),
        new Text({
          es: " la probabilidad de que el sexo sea ",
          en: ", the probability that the gender is ",
        }),
        new InlineCode("female"),
        new Text({ es: " será ", en: " will be " }),
        new InlineCode("0.8"),
        new Text({ es: ", sino ", en: ", otherwise " }),
        new InlineCode("0.2"),
        new Text({ es: ".", en: "." }),
      ]),
    ])
  }
}

export const PROBABILITY = new ProbabilityPage()

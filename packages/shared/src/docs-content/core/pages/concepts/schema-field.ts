import { DocPage } from "../../base/doc-page"
import {
  Bold,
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
import { ARRAY_FIELD_EXAMPLE_BLOCK } from "./schema-field/array-field-example"
import { ARRAY_FUNCTION_DEFINITION_BLOCK } from "./schema-field/array-function-definition"
import { ARRAY_FUNCTION_EXAMPLE_BLOCK } from "./schema-field/array-function-example"
import { ARRAY_FUNCTION_PARAMS_BLOCK } from "./schema-field/array-function-params"
import { ARRAY_LIMIT_EXAMPLE_BLOCK } from "./schema-field/array-limit-example"
import { ARRAY_LIMIT_PARAMS_BLOCK } from "./schema-field/array-limit-params"
import { DEFINITION_BLOCK } from "./schema-field/definition"
import { FLOAT_NULL_EXAMPLE_BLOCK } from "./schema-field/float-null-example"
import { FUNCTION_NULL_EXAMPLE_BLOCK } from "./schema-field/function-null-example"
import { INTEGER_NULL_EXAMPLE_BLOCK } from "./schema-field/integer-null-example"
import { NULL_FUNCTION_DEFINITION_BLOCK } from "./schema-field/null-function-definition"
import { NULL_FUNCTION_PARAMS_BLOCK } from "./schema-field/null-function-params"
import { OBJECT_PARAMS_BLOCK } from "./schema-field/object-params"
import { DATASET } from "./dataset"
import { SCHEMA } from "./schema"
import { CUSTOM, KEY } from "../field-types/field-types-section"

export const PARAMS = new Heading({
  level: HeadingLevel.Two,
  id: "params",
  title: { es: "Parámetros", en: "Params" },
})
export const ARRAY_FIELDS = new Heading({
  level: HeadingLevel.Two,
  id: "array-fields",
  title: { es: "Campos que son arreglos", en: "Array fields" },
})
export const ARRAY_LIMITS = new Heading({
  level: HeadingLevel.Three,
  id: "array-limits",
  title: { es: "Límites del arreglo", en: "Array limits" },
})
export const ARRAY_LIMIT_FUNCTION = new Heading({
  level: HeadingLevel.Three,
  id: "array-limit-function",
  title: { es: "Límites a través de una función", en: "Array limits function" },
})
export const NULL_FIELDS = new Heading({
  level: HeadingLevel.Two,
  id: "null-fields",
  title: { es: "Campos nulos", en: "Null fields" },
})
export const SPECIFIC_NULL_NUMBER = new Heading({
  level: HeadingLevel.Three,
  id: "specific-null-number",
  title: { es: "Cantidad específica de campos nulos", en: "Specific amount of null fields" },
})
export const NULL_PROBABILITY = new Heading({
  level: HeadingLevel.Three,
  id: "null-probability",
  title: { es: "Probabilidades de valor nulo", en: "Null value probabilities" },
})
export const NULL_FUNCTION = new Heading({
  level: HeadingLevel.Three,
  id: "null-function",
  title: { es: "Valor nulo a través de funciones", en: "Null value function" },
})

export class SchemaFieldPage extends DocPage {
  constructor() {
    super({
      slug: "schema-field",
      title: { en: "Schema field", es: "Campos de un schema" },
      description: {
        es: "Aprende sobre los parámetros que pueden configurar la definición de un campo dentro de un schema en Chaca",
        en: "Learn about the parameters that can configure the schema field definition in Chaca",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({ es: "Un campo dentro de un ", en: "A field within a " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " puede ser definido de dos formas:", en: " can be defined in two ways:" }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new Text({
              es: "Una forma simple donde se define el ",
              en: "A simple form where you define the ",
            }),
            new PageLink({
              target: CUSTOM,
              text: [new Text({ es: "tipo de campo", en: "field type" })],
            }),
            new Text({ es: " a utilizar.", en: " to be used." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "Un objeto donde se puede modificar la forma en la que se genera el valor.",
              en: "An object where you can modify the way the value is generated.",
            }),
          ],
        }),
      ]),
      DEFINITION_BLOCK,
      new Information({
        type: InformationType.Tip,
        title: { es: "Tipos de campo configurables", en: "Configurable field types" },
        blocks: [
          new Paragraph([
            new Text({
              es: "No todos los tipos de campo pueden ser configurables. Revisa la documentación de los ",
              en: "Not all field types can be configured. Check the documentation for the ",
            }),
            new PageLink({
              target: KEY,
              text: [new Text({ es: "tipos de campos", en: "available field types" })],
            }),
            new Text({
              es: " disponibles para saber cuáles puedes configurar.",
              en: " to find out which ones you can configure.",
            }),
          ]),
        ],
      }),
      PARAMS,
      new Paragraph([
        new Text({ es: "Todos los campos de un ", en: "All fields on a " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " pueden ser configurados para que el valor resultante en cada documento sea ",
          en: " can be configured so that the resulting value in each document is either ",
        }),
        new InlineCode("null"),
        new Text({
          es: " o un arreglo de valores. Esto se puede hacer definiendo un objeto con los siguientes campos.",
          en: " or an array of values. This can be done by defining an object with the following fields.",
        }),
      ]),
      OBJECT_PARAMS_BLOCK,
      ARRAY_FIELDS,
      new Paragraph([
        new Text({ es: "Los campos de un ", en: "Fields on a " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " pueden ser modificados para que devuelvan valores en forma de arreglo del ",
          en: " can be modified to return values as an array of the defined ",
        }),
        new PageLink({ target: KEY, text: [new Text({ es: "tipo de campo", en: "field type" })] }),
        new Text({ es: " definido.", en: " ." }),
      ]),
      ARRAY_FIELD_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Excepción", en: "Exception" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Cualquier error en la definición del parámetro ",
              en: "Any error in the definition of the parameter ",
            }),
            new InlineCode("isArray"),
            new Text({ es: " lanzará la excepción ", en: " will throw the exception " }),
            new InlineCode("WrongArrayDefinitionError"),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      ARRAY_LIMITS,
      new Paragraph([
        new Text({
          es: "Obviamente en los contextos reales los campos con valores en forma de arreglos varían en longitud dentro de cada documento. Esto se puede configurar definiendo las propiedades ",
          en: "Obviously in real contexts fields with array values vary in length on each document. This can be configured by defining the properties ",
        }),
        new InlineCode("min"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("max"),
        new Text({
          es: ". Para cada documento se generará una longitud del arreglo que se encuentre entre los límites definidos.",
          en: ". For each document an array length will be generated, this value would be between the defined limits.",
        }),
      ]),
      ARRAY_LIMIT_PARAMS_BLOCK,
      ARRAY_LIMIT_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Límites correctos", en: "Correct limits" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Debes asegurarte de que el valor de ",
              en: "You must ensure that the value of ",
            }),
            new InlineCode("max"),
            new Text({ es: " sea mayor al valor de ", en: " is greater than the value of " }),
            new InlineCode("min"),
            new Text({
              es: ". Si no se lanzará una excepción.",
              en: ". Otherwise an exception will be thrown.",
            }),
          ]),
        ],
      }),
      ARRAY_LIMIT_FUNCTION,
      new Paragraph([
        new Text({
          es: "En caso de que la longitud del arreglo dependa del valor de los campos del documento generado hasta ese momento esta se puede configurar a través de una función que recibe el estado actual del documento y el estado actual del ",
          en: "If the array length depends on the fields values of the document generated until that moment, this can be configured through a function that receives the current state of the document and the current state of the ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "Dataset", en: "Dataset" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      ARRAY_FUNCTION_DEFINITION_BLOCK,
      ARRAY_FUNCTION_PARAMS_BLOCK,
      ARRAY_FUNCTION_EXAMPLE_BLOCK,
      new Paragraph([
        new Localized({
          es: [
            new Literal(
              "En este ejemplo dependiendo de la edad del usuario la cantidad de posts escritos varía. Si la edad es mayor a 40 se seleccionarán de 10 a 20 ",
            ),
            new InlineCode("id"),
            new Literal(" de los documentos generados por el "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Post"),
            new Literal(" y en caso contrario el arreglo tendrá como máximo 5 valores."),
          ],
          en: [
            new Literal(
              "In this example, depending the user age, the number of posts written varies. If the age is greater than 40, 10 to 20 ",
            ),
            new InlineCode("id"),
            new Literal(" will be selected from the documents generated by the "),
            new InlineCode("Post"),
            new Literal(" "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" and otherwise the array will have a maximum of 5 values."),
          ],
        }),
      ]),
      NULL_FIELDS,
      new Paragraph([
        new Text({
          es: "Para los campos que pueden tener valor ",
          en: "For fields that can have a ",
        }),
        new InlineCode("null"),
        new Text({
          es: " en los documentos a generar se puede configurar a través de la propiedad ",
          en: " value on the documents to be generated, this can be configured through the property ",
        }),
        new InlineCode("possibleNull"),
        new Text({ es: ".", en: "." }),
      ]),
      new Paragraph([
        new Text({
          es: "El valor para esta configuración puede ser una de las siguientes 3 opciones:",
          en: "The value for this setting can be one of the following 3 options:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new Text({
              es: "Un número entero que indique la cantidad de documentos en los cuales el campo tendrá valor ",
              en: "An integer indicating the number of documents in which the field will have a ",
            }),
            new InlineCode("null"),
            new Text({ es: ".", en: " value." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "Un número flotante entre 0 y 1 que indique la probabilidad de que en cada documento el campo tenga valor ",
              en: "A float between 0 and 1 indicating the probability that in each document the field will have a ",
            }),
            new InlineCode("null"),
            new Text({ es: ".", en: " value." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({ es: "Un ", en: "A " }),
            new InlineCode("boolean"),
            new Text({
              es: " que indique si siempre se generará ",
              en: " indicating whether or not ",
            }),
            new InlineCode("null"),
            new Text({ es: " o no.", en: " will always be generated." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({ es: "Una función que devuelve un ", en: "A function that returns a " }),
            new InlineCode("boolean"),
            new Text({ es: " o un valor de probabilidad.", en: " or a probability value." }),
          ],
        }),
      ]),
      new Information({
        type: InformationType.Danger,
        title: { es: "Excepción", en: "Exception" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Cualquier error en la definición del parámetro ",
              en: "Any error in the definition of the ",
            }),
            new InlineCode("possibleNull"),
            new Text({ es: " lanzará la excepción ", en: " parameter will throw the " }),
            new InlineCode("WrongPossibleNullDefinitionError"),
            new Text({ es: ".", en: " exception." }),
          ]),
        ],
      }),
      SPECIFIC_NULL_NUMBER,
      new Paragraph([
        new Text({ es: "Si se define un número entero como ", en: "If an integer is defined as " }),
        new InlineCode("possibleNull"),
        new Text({
          es: " se elegirá esa cantidad de documentos de forma aleatoria y se asignará ",
          en: " then that number of documents will be chosen randomly and ",
        }),
        new InlineCode("null"),
        new Text({ es: " al campo definido.", en: " will be assigned to the defined field." }),
      ]),
      INTEGER_NULL_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({ es: "En este ejemplo al definir ", en: "In this example, defining " }),
        new InlineCode("possibleNull"),
        new Text({ es: " como ", en: " as " }),
        new InlineCode("2"),
        new Text({
          es: " se escogen 2 documentos de forma aleatoria y se asigna ",
          en: " selects 2 random documents and assigns ",
        }),
        new InlineCode("null"),
        new Text({ es: " al valor del campo ", en: " to the value " }),
        new InlineCode("username"),
        new Text({ es: ".", en: " field." }),
      ]),
      NULL_PROBABILITY,
      new Paragraph([
        new Text({
          es: "Para casos donde no se necesite un número específico de campos con valor ",
          en: "For cases where a specific number of fields with a ",
        }),
        new InlineCode("null"),
        new Text({
          es: " se puede definir un valor flotante de probabilidad que se encuentre entre 0 y 1. ",
          en: " value is not needed, a float probability value can be defined that is between 0 and 1. ",
        }),
        new Bold([
          new Text({
            es: "Siendo 1 la probabilidad más alta de que el valor sea ",
            en: "With 1 being the highest probability of the value being ",
          }),
          new InlineCode("null"),
          new Text({ es: " y 0 la más baja", en: " and 0 being the lowest" }),
        ]),
        new Text({ es: ".", en: "." }),
      ]),
      new Paragraph([
        new Localized({
          es: [
            new Literal(
              "En la generación de cada documento se genera un número aleatorio entre 0 y 1, si este es menor al parámetro ",
            ),
            new InlineCode("possibleNull"),
            new Literal(" será "),
            new InlineCode("null"),
            new Literal(", sino se generará el valor del "),
            new PageLink({ target: KEY, text: [new Literal("tipo de campo")] }),
            new Literal(" definido."),
          ],
          en: [
            new Literal(
              "When generating each document, a random number between 0 and 1 is generated. If this is less than the parameter ",
            ),
            new InlineCode("possibleNull"),
            new Literal(" it will return "),
            new InlineCode("null"),
            new Literal(", otherwise the value of the defined field type will be generated."),
          ],
        }),
      ]),
      new Information({
        type: InformationType.Danger,
        title: {
          es: "Valor de probabilidad fuera del límite",
          en: "Probability value out of bounds",
        },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si defines un valor de probabilidad mayor a ",
              en: "If you define a probability value greater than ",
            }),
            new InlineCode("1"),
            new Text({ es: " o menor que ", en: " or less than " }),
            new InlineCode("0"),
            new Text({ es: " se lanzará la excepción ", en: " the exception " }),
            new InlineCode("WrongPossibleNullDefinitionError"),
            new Text({ es: ".", en: " will be thrown." }),
          ]),
        ],
      }),
      FLOAT_NULL_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({ es: "En este ejemplo al definir ", en: "In this example, by defining " }),
        new InlineCode("possibleNull"),
        new Text({ es: " con valor ", en: " with value " }),
        new InlineCode("0.7"),
        new Text({
          es: " existe mayor probabilidad de que el campo ",
          en: " there is a greater probability that the field ",
        }),
        new InlineCode("username"),
        new Text({
          es: " sea nulo en los documentos, por lo que en la mayoría de ocasiones se debe cumplir esta situación.",
          en: " is null in the documents, so in most cases this situation should happend.",
        }),
      ]),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Al ser valores probabilísticos la cantidad de documentos que contengan el campo con valor ",
              en: "Because these are probabilistic values, the number of documents that contain the field with ",
            }),
            new InlineCode("null"),
            new Text({
              es: " varía en cada generación que se ejecute.",
              en: " value varies in each generation that is executed.",
            }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Warning,
        title: { es: "Probabilidades absolutas", en: "Absolute probabilities" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Los valores de probabilidad deben ser valores entre ",
              en: "The probability values must be values between ",
            }),
            new InlineCode("0"),
            new Text({ es: " y ", en: " and " }),
            new InlineCode("1"),
            new Text({
              es: ". En caso de definir uno de estos límites (",
              en: ". If one of these limits is defined (",
            }),
            new InlineCode("0"),
            new Text({ es: " o ", en: " or " }),
            new InlineCode("1"),
            new Text({
              es: ") como valor de probabilidad se tomará como la cantidad de documentos que tendrán el campo definido como ",
              en: ") the probability value will be taken as the number of documents that will have the field defined as ",
            }),
            new InlineCode("null"),
            new Text({ es: ".", en: ". " }),
          ]),
          new Paragraph([
            new Text({
              es: "Si deseas indicar que un campo siempre tendrá valor ",
              en: "If you want to indicate that a field will always have a ",
            }),
            new InlineCode("null"),
            new Text({
              es: ", o en caso contrario, que nunca lo tendrá, puedes utilizar los ",
              en: " value, or on contrary, that it will never have a value, you can use the ",
            }),
            new InlineCode("boolean"),
            new Text({ es: ", ", en: " definition, " }),
            new InlineCode("true"),
            new Text({ es: " para que siempre se genere un valor ", en: " to always generate a" }),
            new InlineCode("null"),
            new Text({ es: " y ", en: " value and " }),
            new InlineCode("false"),
            new Text({
              es: " para conseguir el efecto contrario.",
              en: " to get the opposite effect.",
            }),
          ]),
        ],
      }),
      NULL_FUNCTION,
      new Paragraph([
        new Text({
          es: "Si la probabilidad de que el campo tenga valor ",
          en: "If the probability of the field having a ",
        }),
        new InlineCode("null"),
        new Text({
          es: " en cada documento depende de los campos generados hasta en ese momento en el documento o del estado actual del ",
          en: " value in each document depends on the fields generated until that point in the document or on the current state of the ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: " se puede definir ", en: " you can define " }),
        new InlineCode("possibleNull"),
        new Text({
          es: " como una función que retorne un valor de probabilidad entre ",
          en: " as a function that returns a probability value between ",
        }),
        new InlineCode("0"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("1"),
        new Text({ es: " o un ", en: " or a " }),
        new InlineCode("boolean"),
        new Text({ es: ".", en: "." }),
      ]),
      NULL_FUNCTION_DEFINITION_BLOCK,
      NULL_FUNCTION_PARAMS_BLOCK,
      FUNCTION_NULL_EXAMPLE_BLOCK,
    ])
  }
}

export const SCHEMA_FIELD = new SchemaFieldPage()

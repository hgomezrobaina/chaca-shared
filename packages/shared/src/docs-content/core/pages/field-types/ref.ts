import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DEFINITION_BLOCK } from "./ref/definition"
import { FIRST_NULL_EXAMPLE_BLOCK } from "./ref/first-null-example"
import { OWN_REF_EXAMPLE_BLOCK } from "./ref/own-ref-example"
import { REF_EXAMPLE_BLOCK } from "./ref/ref-example"
import { REF_PARAMS_BLOCK } from "./ref/ref-params"
import { UNIQUE_EXAMPLE_BLOCK } from "./ref/unique-example"
import { USER_WHERE_EXAMPLE_BLOCK } from "./ref/user-where-example"
import { WHERE_EXAMPLE_BLOCK } from "./ref/where-example"
import { WHERE_PARAMS_BLOCK } from "./ref/where-params"
import { WRONG_UNIQUE_EXAMPLE_BLOCK } from "./ref/wrong-unique-example"
import { KEY } from "./key"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { CYCLIC_DEPENDENCE } from "../concepts/dataset"

export const FILTER_DOCUMENTS = new Heading({
  level: HeadingLevel.Two,
  id: "filter-documents",
  title: { es: "Filtrar documentos referenciados", en: "Filter referenced documents" },
})
export const REF_UNIQUE = new Heading({
  level: HeadingLevel.Two,
  id: "unique",
  title: { es: "Referencias únicas", en: "Unique references" },
})
export const OWN_REF = new Heading({
  level: HeadingLevel.Two,
  id: "own-refs",
  title: { es: "Referencias propias", en: "Own references" },
})

export class RefPage extends DocPage {
  constructor() {
    super({
      slug: "ref",
      title: { en: "Ref", es: "Ref" },
      description: {
        es: "Aprende a utilizar el campo ref para relacionar varios schemas dentro de un mismo dataset",
        en: "Learn how to use the ref field to relate multiple schemas in the same dataset",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({ es: "Para relacionar de forma directa dos ", en: "To directly relate two " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " dentro de un ", en: " inside a " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " el campo referencia resulta la vía más útil. Este campo selecciona para cada documento del ",
          en: " the reference field is the most useful way. This field selects for each document in the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " uno de los valores del campo referenciado.",
          en: " one of the values of the referenced field.",
        }),
      ]),
      DEFINITION_BLOCK,
      REF_PARAMS_BLOCK,
      new Information({
        type: InformationType.Tip,
        title: { es: "Referenciar campos llave", en: "Referencing key fields" },
        blocks: [
          new Paragraph([
            new Text({ es: "Solo pueden ser referenciados los ", en: "Only " }),
            new PageLink({
              target: KEY,
              text: [new Text({ es: "campos llave", en: "key fields" })],
            }),
            new Text({ es: ".", en: " can be referenced." }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({ es: "Un campo ", en: "A " }),
            new InlineCode("ref"),
            new Text({
              es: " puede ser referenciado por otro de su mismo tipo, pero este debe estar definido como un ",
              en: " field can be referenced by another of the same type, but it must be defined as a ",
            }),
            new PageLink({ target: REF, text: [new Text({ es: "campo llave", en: "key field" })] }),
            new Text({ es: ".", en: " first." }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Un ejemplo del uso para este tipo de campos se ve reflejado en la relación entre usuarios y productos en el contexto de un Ecommerce. Donde 1 usuario puede crear varios productos.",
          en: "An example of the use of this field types is reflected in the relationship between users and products on a ecommerce context, where 1 user can create several products.",
        }),
      ]),
      REF_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Referencia errónea", en: "Bad reference" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si se intenta referenciar un campo de forma errónea se lanzará la excepción ",
              en: "If you try to reference a field incorrectly, the exception ",
            }),
            new InlineCode("NotExistFieldError"),
            new Text({ es: ".", en: " will be thrown ." }),
          ]),
        ],
      }),
      FILTER_DOCUMENTS,
      new Paragraph([
        new Text({
          es: "En ciertas ocasiones no todos los documentos del ",
          en: "Sometimes not all documents in the referenced ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " a referenciar son válidos para ser escogidos. Para ello los campos ",
          en: "are valid to be selected. To do this, the ",
        }),
        new InlineCode("ref"),
        new Text({
          es: " pueden recibir una función que permite filtrar estos documentos utilizando sus campos generados y el estado actual del ",
          en: " fields can receive a function that allows these documents to be filtered using their generated fields and the current state of the ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      WHERE_PARAMS_BLOCK,
      new Paragraph([
        new Localized({
          es: [
            new Literal("Por ejemplo, si se quiere seleccionar para el "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Shop"),
            new Literal(" solamente productos con cantidad mayor a "),
            new InlineCode("0"),
            new Literal("."),
          ],
          en: [
            new Literal(
              "For example, if you want to select only products with a quantity greater than ",
            ),
            new InlineCode("0"),
            new Literal(" for the "),
            new InlineCode("Shop"),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" ."),
          ],
        }),
      ]),
      WHERE_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({
          es: "Ya que se tiene la información de cada producto a este ejemplo se le puede añadir la validación de que el producto no pueda ser comprado por el usuario que lo haya creado.",
          en: "Since we have the information for each product, we can add the validation to this example that the product cannot be purchased by the user who created it.",
        }),
      ]),
      USER_WHERE_EXAMPLE_BLOCK,
      REF_UNIQUE,
      new Paragraph([
        new Text({
          es: "Una de las peculiaridades del método ",
          en: "One of the peculiarities of the ",
        }),
        new InlineCode("ref"),
        new Text({
          es: " es que todas las relaciones entre ",
          en: " method is that all relationships between ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " creadas son de uno a muchos, o sea que la referencia escogida para un campo puede repetirse en otros documentos del mismo ",
          en: " created are one-to-many, meaning that the reference chosen for a field can be repeated in other documents of the same ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      new Paragraph([
        new Text({
          es: "Si se quiere conseguir que las relaciones entre un ",
          en: "If you want to achieve one-to-one relationships between one ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " y otro sea de uno a uno, donde no se repita una referencia en más de un documento, se debe definir el parámetro ",
          en: " and another, where a reference is not repeated in more than one document, you must define the parameter ",
        }),
        new InlineCode("unique"),
        new Text({ es: " como ", en: " as " }),
        new InlineCode("true"),
        new Text({ es: ".", en: "." }),
      ]),
      new Paragraph([
        new Text({
          es: "Para el caso donde se tienen dos entidades ",
          en: "In the case where there are two entities ",
        }),
        new InlineCode("Worker"),
        new Text({ es: " y ", en: " and " }),
        new InlineCode("User"),
        new Text({
          es: ", donde a cada trabajador le corresponde solamente el ",
          en: ", where each worker corresponds only to the ",
        }),
        new InlineCode("id"),
        new Text({
          es: " de un usuario, se pueden generar los datos de la siguiente forma.",
          en: " of a user, the data can be generated in the following way.",
        }),
      ]),
      UNIQUE_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({
          es: "Como se puede observar, a diferencia del ejemplo mostrado al principio de la sección, en el campo ",
          en: "As you can see, unlike the example shown at the beginning of the section, the ",
        }),
        new InlineCode("id"),
        new Text({
          es: " de los documentos generados en ",
          en: " field of the documents generated in ",
        }),
        new InlineCode("Worker"),
        new Text({
          es: " se tienen valores únicos para cada documento.",
          en: " has unique values for each document.",
        }),
      ]),
      new Information({
        type: InformationType.Danger,
        title: {
          es: "Documentos suficientes para referenciar",
          en: "Enough documents to reference",
        },
        blocks: [
          new Paragraph([
            new Text({ es: "Si se configura el parámetro ", en: "Setting the " }),
            new InlineCode("unique"),
            new Text({ es: " como ", en: " parameter to " }),
            new InlineCode("true"),
            new Text({
              es: " se debe asegurar que la cantidad de documentos sean suficientes para satisfacer a todos los documentos del ",
              en: " must ensure that the number of documents is sufficient to satisfy all documents in the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: ". Si no se lanzará una excepción ", en: ". Otherwise a " }),
            new InlineCode("NotEnoughValuesForRefError"),
            new Text({ es: ".", en: " exception will be thrown." }),
          ]),
          new Paragraph([
            new Localized({
              es: [
                new Literal("Utilizando el ejemplo anterior si se generan menos de "),
                new InlineCode("3"),
                new Literal(" documentos para el "),
                new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
                new Literal(" "),
                new InlineCode("User"),
                new Literal(
                  " no existirían suficientes documentos para referenciar de forma única al campo ",
                ),
                new InlineCode("Worker.id"),
              ],
              en: [
                new Literal("Using the example above, if less than "),
                new InlineCode("3"),
                new Literal(" documents are generated for the "),
                new InlineCode("User"),
                new Literal(" "),
                new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
                new Literal(
                  " there would not be enough documents to uniquely reference the field ",
                ),
                new InlineCode("Worker.id"),
              ],
            }),
          ]),
          WRONG_UNIQUE_EXAMPLE_BLOCK,
        ],
      }),
      OWN_REF,
      new Paragraph([
        new Localized({
          es: [
            new Literal("Un campo "),
            new InlineCode("ref"),
            new Literal(" puede referenciar al "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" en el que se encuentra definido sin necesidad de provocar una "),
            new PageLink({
              target: DATASET,
              anchor: CYCLIC_DEPENDENCE,
              text: [new Literal("dependencia cíclica")],
            }),
            new Literal(". Por ejemplo, para definir un "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Category"),
            new Literal(
              " donde cada categoría puede tener una categoría padre se puede hacer de la siguiente forma.",
            ),
          ],
          en: [
            new Literal("A "),
            new InlineCode("ref"),
            new Literal(" field can reference the "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" in which it is defined without causing a "),
            new PageLink({
              target: DATASET,
              anchor: CYCLIC_DEPENDENCE,
              text: [new Literal("cyclic dependency")],
            }),
            new Literal(". For example, to define a "),
            new InlineCode("Category"),
            new Literal(" "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(
              " where each category can have a parent category, you can do it as follows.",
            ),
          ],
        }),
      ]),
      OWN_REF_EXAMPLE_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "Referencias nulas", en: "Null References" },
        blocks: [
          new Paragraph([
            new Text({ es: "Los datos para cada ", en: "The data for each " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " son creados de forma secuencial. Por lo cuando se crea el primer documento, al buscar una referencia en el propio ",
              en: " is created sequentially. Therefore, when the first document is created, when looking for a reference in the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " no existirán documentos para referenciar. Por esta razón, es que el primer documento generado siempre tendrá valor ",
              en: " itself, there will be no documents to reference. For this reason, the first document generated will always have a ",
            }),
            new InlineCode("null"),
            new Text({ es: " para ese campo.", en: " value for that field." }),
          ]),
          FIRST_NULL_EXAMPLE_BLOCK,
        ],
      }),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si un campo referencia a su propio ",
              en: "If a field references its own ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " automáticamente el parámetro ", en: " the " }),
            new InlineCode("nullOnEmpty"),
            new Text({ es: " es convertido a ", en: " parameter is automatically converted to " }),
            new InlineCode("true"),
            new Text({
              es: ", ya que el primer devuelto por la referencia siempre será ",
              en: ", because the first returned by the reference will always be ",
            }),
            new InlineCode("null"),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
    ])
  }
}

export const REF = new RefPage()

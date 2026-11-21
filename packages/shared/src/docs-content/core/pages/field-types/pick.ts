import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Heading,
  HeadingLevel,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { COMMON_FUNC_PROPS_BLOCK } from "./common-func-props"
import { DEFINITION_BLOCK } from "./pick/definition"
import { ENUM_EXAMPLE_BLOCK } from "./pick/enum-example"
import { ENUM_RESULT_BLOCK } from "./pick/enum-result"
import { EXAMPLE_BLOCK } from "./pick/example"
import { FUNCTION_DEFINITION_BLOCK } from "./pick/function-definition"
import { LIMIT_EXAMPLE_BLOCK } from "./pick/limit-example"
import { LIMIT_PARAMS_BLOCK } from "./pick/limit-params"
import { PICK_PARAMS_BLOCK } from "./pick/pick-params"
import { ENUM } from "./enum"
import { DATASET, SCHEMA, SCHEMA_FIELD } from "../concepts/concepts-section"
import { ARRAY_FIELDS } from "../concepts/schema-field"

export const PICK_SPECIFIC_COUNT = new Heading({
  level: HeadingLevel.Two,
  id: "pick-count",
  title: { es: "Cantidad de elementos específica", en: "Specific quantity of elements" },
})
export const ELEMENTS_RANGE = new Heading({
  level: HeadingLevel.Two,
  id: "elements-range",
  title: { es: "Rango de elementos", en: "Values range" },
})
export const CUSTOM_COUNT = new Heading({
  level: HeadingLevel.Two,
  id: "custom-count",
  title: { es: "Cantidad variable de elementos", en: "Variable elements amount" },
})

export class PickPage extends DocPage {
  constructor() {
    super({
      slug: "pick",
      title: { en: "Pick", es: "Pick" },
      description: {
        es: "Aprende a utilizar el campo pick para seleccionar una cantidad de valores limitados para cada documento de forma tal que se genere un arreglo que no contenga valores repetidos",
        en: "Learn how to use the pick field to select a limited number of values for each document in such a way that an array is generated that does not contain repeated values",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Uno de los principales problemas del ",
          en: "One of the main problems with the ",
        }),
        new PageLink({ target: ENUM, text: [new Text({ es: "campo enum", en: "enum field" })] }),
        new Text({
          es: " es que en caso de convertirlo en un ",
          en: " is that if it is converted to an ",
        }),
        new PageLink({
          target: SCHEMA_FIELD,
          anchor: ARRAY_FIELDS,
          text: [new Text({ es: "arreglo de valores", en: "array of values" })],
        }),
        new Text({
          es: " pueden generarse valores repetidos dentro del arreglo.",
          en: " it can generate repeated values inside the array.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Por ejemplo: En el caso de que para un producto de un ecommerce se quieran almacenar las tallas disponibles se puede utilizar un ",
          en: "For example: If you want to store the available sizes for an ecommerce product, you can use an ",
        }),
        new PageLink({ target: ENUM, text: [new Text({ es: "campo enum", en: "enum field" })] }),
        new Text({ es: " de la siguiente forma.", en: " as follows." }),
      ]),
      ENUM_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({ es: "Al generar un objeto del ", en: "Generating an object from the defined " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " definido se puede tener un resultado similar al siguiente.",
          en: " can result in a result similar to the next one.",
        }),
      ]),
      ENUM_RESULT_BLOCK,
      new Paragraph([
        new Text({
          es: "Como se puede observar, en el documento generado la talla ",
          en: "As you can see, in the generated document the size ",
        }),
        new InlineCode("L"),
        new Text({
          es: " se repite dentro del arreglo, hecho que no debería ocurrir. Para esta problemática existe el campo ",
          en: " is repeated inseide the array, which should not occur. For this problem exists the field ",
        }),
        new InlineCode("pick"),
        new Text({ es: ".", en: "." }),
      ]),
      new Paragraph([
        new Text({
          es: "Este campo devuelve para cada documento un arreglo con una cantidad de valores pertenecientes a los definidos como valores posibles, pero en este caso en el arreglo no existirán valores repetidos.",
          en: "This field returns for each document an array with a number of values belonging to those defined as possible, but in this case will not contain repeated values in the array.",
        }),
      ]),
      DEFINITION_BLOCK,
      PICK_PARAMS_BLOCK,
      new Paragraph([
        new Text({
          es: "Utilizando el ejemplo presentado anteriormente la definición de las tallas para un producto pueden ser definidas de la siguiente forma utilizando el método ",
          en: "Using the example presented above, the definition of sizes for a product can be defined in the following way using the ",
        }),
        new InlineCode("pick"),
        new Text({ es: ".", en: " method." }),
      ]),
      EXAMPLE_BLOCK,
      PICK_SPECIFIC_COUNT,
      new Paragraph([
        new Text({
          es: "La cantidad de elementos a escoger al ser definida como un número indica que para cada generación serán creado un arreglo con esa cantidad de valores.",
          en: "The elements number to choose from, when is defined as a number, indicates that for each generation an array with that number of values will be created.",
        }),
      ]),
      EXAMPLE_BLOCK,
      ELEMENTS_RANGE,
      new Paragraph([
        new Text({
          es: "Similar a la configuración para devolver un valor en forma de ",
          en: "Similar to the setting to return a value in ",
        }),
        new PageLink({
          target: SCHEMA_FIELD,
          anchor: ARRAY_FIELDS,
          text: [new Text({ es: "arreglo", en: "array" })],
        }),
        new Text({
          es: " se puede definir una cantidad máxima y mínima de valores que pueden ser escogidos en cada documento.",
          en: " form you can define a maximum and minimum amount of values that can be chosen in each document.",
        }),
      ]),
      LIMIT_PARAMS_BLOCK,
      LIMIT_EXAMPLE_BLOCK,
      CUSTOM_COUNT,
      new Paragraph([
        new Text({
          es: "Si se quiere utilizar el estado actual del ",
          en: "If you want to use the current state of the ",
        }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " y del documento a crear se puede definir la cantidad de elementos a escoger como una función que recibe estos estados y debe devolver un número o los límites del arreglo a generar.",
          en: " or the document to be created, you can define the number of elements to choose as a function that receives estos states and must return a number or the limits of the array to be generated.",
        }),
      ]),
      FUNCTION_DEFINITION_BLOCK,
      COMMON_FUNC_PROPS_BLOCK,
    ])
  }
}

export const PICK = new PickPage()

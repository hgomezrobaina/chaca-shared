import { DocContent, InlineCode, PageLink, Paragraph, Text } from "../../../../content-model"
import { DocPage } from "../../base/doc-page"
import { OVERVIEW } from "../modules/modules-section"
import { ONE_OF_ARRAY_BLOCKS } from "./utils/one-of-array"
import { SUM_DATE_RANGE_BLOCKS } from "./utils/sum-date-range"
import { REPLACE_SYMBOLS_BLOCKS } from "./utils/replace-symbols"
import { CAMEL_CASE_BLOCKS } from "./utils/camel-case"
import { CAPITAL_CASE_BLOCKS } from "./utils/capital-case"
import { DOT_CASE_BLOCKS } from "./utils/dot-case"
import { PASCAL_CASE_BLOCKS } from "./utils/pascal-case"
import { SENTENCE_CASE_BLOCKS } from "./utils/sentence-case"
import { SNAKE_CASE_BLOCKS } from "./utils/snake-case"
import { PICK_BLOCKS } from "./utils/pick"
import { MULTIPLE_BLOCKS } from "./utils/multiple"

export { REPLACE_SYMBOLS } from "./utils/replace-symbols"

export class UtilsPage extends DocPage {
  constructor() {
    super({
      slug: "utils",
      title: { en: "Utils", es: "Utils" },
      description: {
        es: "Aprende como utilizar los métodos útiles para generar los valores de los módulos de Chaca",
        en: "Learn how to use the Chaca util methods to generate module values",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Chaca provee algunas de las funciones que son utilizadas para generar los valores en los ",
          en: "Chaca provides some of the functions used to generate values in the ",
        }),
        new PageLink({ target: OVERVIEW, text: [new Text({ es: "módulos", en: "modules" })] }),
        new Text({
          es: ". Para utilizarlas solo es necesario acceder a la propiedad ",
          en: ". To use them, simply access the ",
        }),
        new InlineCode("chaca.utils"),
        new Text({
          es: " donde se encuentran los siguientes métodos.",
          en: " property, where the following methods can be found.",
        }),
      ]),
      ...ONE_OF_ARRAY_BLOCKS,
      ...SUM_DATE_RANGE_BLOCKS,
      ...REPLACE_SYMBOLS_BLOCKS,
      ...CAMEL_CASE_BLOCKS,
      ...CAPITAL_CASE_BLOCKS,
      ...DOT_CASE_BLOCKS,
      ...PASCAL_CASE_BLOCKS,
      ...SENTENCE_CASE_BLOCKS,
      ...SNAKE_CASE_BLOCKS,
      ...PICK_BLOCKS,
      ...MULTIPLE_BLOCKS,
    ])
  }
}

export const UTILS = new UtilsPage()

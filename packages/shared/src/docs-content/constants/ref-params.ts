import { InlineCode, InlineNode, PageLink, Text } from "@chacajs/content-model"
import { DATASET } from "../core/pages/concepts/concepts-section"

export const UNIQUE_PARAM_DESCRIPTION: InlineNode[] = [
  new Text({
    es: "El valor escogido no puede ser escogido por más de 1 documento",
    en: "The chosen value cannot be chosen by more than 1 document",
  }),
]

export const FIELD_PARAM_DESCRIPTION: InlineNode[] = [
  new Text({
    es: "Ruta del campo a referenciar dentro del ",
    en: "Path of the field to reference on the ",
  }),
  new PageLink({ target: () => DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
  new Text({
    es: ". Separando con ",
    en: ". Separating the field nesting level with ",
  }),
  new InlineCode("."),
  new Text({
    es: " el nivel de anidación del campo. Por ejemplo: ",
    en: ". For example: ",
  }),
  new InlineCode("User.id"),
]

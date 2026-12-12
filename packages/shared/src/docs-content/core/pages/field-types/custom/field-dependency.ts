import {
  CodeExample,
  CodeLanguage,
  Information,
  InformationType,
  PageLink,
  Paragraph,
  Text,
} from "../../../../../content-model"
import { SCHEMA } from "../../concepts/schema"

const code = `
const movieSchema = chaca.schema({
    id: () => modules.id.uuid(),
    image: () => modules.image.film(),
    likes: () => modules.datatype.int({ min: 0, max: 50000 }),
    forChildren: ({ currentFields }) => {
        currentFields.category // undefined
    }
    category: chaca.enum(["Horror", "War", "History", "Comedy", "Animation"]),
})
`

export const FIELD_DEPENDENCY_BLOCK = new Information({
  type: InformationType.Warning,
  title: { es: "Dependencia entre campos", en: "Dependency between fields" },
  blocks: [
    new Paragraph([
      new Text({ es: "Los campos dentro de un ", en: "The fields inside a " }),
      new PageLink({ target: () => SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
      new Text({
        es: " se generan de forma secuencial. Por lo que se debe evitar intentar acceder desde un campo al valor de otro que se encuentre definido más abajo en el objeto.",
        en: " are generated sequentially. So you should avoid trying to access, from one field, the value of another one defined further down in the object.",
      }),
    ]),
    new CodeExample({
      title: { en: "Wrong fields dependency", es: "Dependencia errónea entre campos" },
      code,
      language: CodeLanguage.Typescript,
    }),
  ],
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const movieSchema = chaca.schema({
    id: () => modules.id.uuid(),
    image: () => modules.image.film(),
    likes: () => modules.datatype.int({ min: 0, max: 50000 }),
    category: chaca.enum(["Horror", "War", "History", "Comedy"])
})
`

export const MOVIE_SCHEMA_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Movie schema definition", es: "Definición del schema Movie" },
  code: code,
  language: CodeLanguage.Typescript,
})

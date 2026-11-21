import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const movieSchema = chaca.schema({
    id: () => modules.id.uuid(),
    image: () => modules.image.film(),
    likes: () => modules.datatype.int({ min: 0, max: 50000 }),
    category: chaca.enum(["Horror", "War", "History", "Comedy", "Animation"]),
    forChildren: ({ currentFields }) => {
        return currentFields.category === "Animation" || currentFields.category === "Comedy"
    }
})
`

export const NEW_MOVIE_SCHEMA_BLOCK = new CodeExample({
  title: { en: "Movie schema definition", es: "Definición del schema Movie" },
  code: code,
  language: CodeLanguage.Typescript,
})

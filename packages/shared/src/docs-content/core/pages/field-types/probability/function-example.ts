import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const userSchema = chaca.schema({
    id: chaca.sequence(),
    sex: chaca.probability([
        { value: "male", chance: 0.5 },
        { 
            value: "female", 
            chance: async ({ store, currentFields }) => {
                const posts = await store.get("Post.category", {
                    where: (fields) => fields.userId === currentFields.id
                })

                const count = posts.map(c => c === "Beauty")

                return count > 3 ? 0.8 : 0.2
            }
        }
    ])
})
`

export const FUNCTION_EXAMPLE_BLOCK = new CodeExample({
  title: {
    en: "Sex field using chance function",
    es: "Campo sex utilizando una función de probabilidad",
  },
  code: code,
  language: CodeLanguage.Typescript,
})

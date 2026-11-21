import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const userSchema = chaca.schema({
    id: () => modules.id.uuid(),
    age: () => modules.datatype.int({ min: 18, max: 90 }),
    posts: {
        type: chaca.ref('Post.id'),
        isArray: ({ currentFields }) => {
            if(currentFields.age > 40) {
                return {
                    min: 10,
                    max: 20
                }
            }
            else {
                return {
                    max: 5           
                }
            }
        }
    }
})
`

export const ARRAY_FUNCTION_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Array function example", es: "Ejemplo de un campo arreglo con una función" },
  code: code,
  language: CodeLanguage.Typescript,
})

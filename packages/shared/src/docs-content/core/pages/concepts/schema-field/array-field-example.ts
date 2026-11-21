import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    numbers: {
        type: () => modules.datatype.int({ min: 5, max: 10 }),
        isArray: 3 // returns an array with 3 numbers
    }
})

await schema.object()

// result
{
   numbers: [7, 2, 9]  
}
`

export const ARRAY_FIELD_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Array field definition", es: "Definición de un campo array" },
  code: code,
  language: CodeLanguage.Typescript,
})

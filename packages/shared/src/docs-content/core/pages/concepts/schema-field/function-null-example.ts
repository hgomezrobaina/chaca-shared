import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({ 
    field1: () => modules.datatype.int({ min: 0, max: 10 }),
    field2: {
        type: () => modules.datatype.int({ min: 0, max: 10 }),
        possibleNull: ({ currentFields }) => {
            if(currentFields.field1 > 5){
                return 0.3
            } else {
                return 0.7 
            }
        }
    }
})
`

export const FUNCTION_NULL_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Null function example", es: "Ejemplo de una función para un valor nulo" },
  code: code,
  language: CodeLanguage.Typescript,
})

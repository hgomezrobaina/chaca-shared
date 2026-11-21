import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    numbers: {
        type: () => modules.datatype.int({ min: 0, max: 10 }),
        isArray: {
            min: 5 // el arreglo tendrá al menos 5 valores
        }
    }
})

const schema = chaca.schema({
    numbers: {
        type: () => modules.datatype.int({ min: 0, max: 10 }),
        isArray: {
            max: 5 // el arreglo tendrá entre 0 y 5 valores
        }
    }
})

const schema = chaca.schema({
    numbers: {
        type: () => modules.datatype.int({ min: 0, max: 10 }),
        isArray: {
            min: 5 
            max: 10 // el arreglo tendrá entre 5 y 10 valores
        }
    }
})
`

export const ARRAY_LIMIT_EXAMPLE_BLOCK = new CodeExample({
  title: { es: "Limitar la longitud del arreglo", en: "Define array limits" },
  code: code,
  language: CodeLanguage.Typescript,
})

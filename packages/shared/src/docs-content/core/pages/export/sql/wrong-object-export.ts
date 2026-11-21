import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
[
    { id: 1, name: "Amaya", age: 21 },
    { id: 2, name: "Jose", age: 23 },
    { 
        id: 3, 
        name: 5, // This throws an exception because 5 is not a string 
        age: 43 
    } 
]
`

export const WRONG_OBJECT_EXPORT_BLOCK = new CodeExample({
  title: {
    en: "Wrong data types for object fields",
    es: "Error de tipos de datos en los objetos",
  },
  code: code,
  language: CodeLanguage.Typescript,
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const dataset = chaca.dataset([
    {
        name: "User",
        documents: 2 // this will throw a NotEnoughValuesForRefError,
        schema: userSchema
    },
    {
        name: "Worker",
        documents: 3,
        schema: workerSchema
    }
])
`

export const WRONG_UNIQUE_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Wrong unique reference", es: "Error en la definición de referencias únicas" },
  code: code,
  language: CodeLanguage.Typescript,
})

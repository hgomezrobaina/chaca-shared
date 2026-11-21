import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const data = [
    { id: 1, name: 'Alberto', age: 20 },
    { id: 2, name: 'Carolina', age: 28 }
]

await chaca.export(data, {
    filename: "user",
    location: "data",
    format: "json"
})
`

export const EXAMPLE_CODE_BLOCK = new CodeExample({
  title: { en: "Export data example code", es: "Ejemplo de exportación de datos" },
  code: code,
  language: CodeLanguage.Typescript,
})

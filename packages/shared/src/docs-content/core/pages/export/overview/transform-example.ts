import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const data = [
    { id: 1, name: 'Alberto', age: 20 },
    { id: 2, name: 'Carolina', age: 28 }
]

chaca.transform(data, {
    filename: "user",
    location: "data",
    format: "json"
})

//[
//    { filename: "user.json", content: "..." }
//]
`

export const TRANSFORM_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Transform data example", es: "Ejemplo de transformación de datos" },
  code: code,
  language: CodeLanguage.Typescript,
})

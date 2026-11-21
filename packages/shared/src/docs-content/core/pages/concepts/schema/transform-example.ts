import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
await userSchema.transform(3, {
    filename: 'user',
    format: 'json',
})

//[
//  {
//    filename: 'user.json',
//    content: '...'
//  }
//]
`

export const TRANSFORM_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Transform schema example", es: "Ejemplo de transformación de un schema" },
  code: code,
  language: CodeLanguage.Typescript,
})

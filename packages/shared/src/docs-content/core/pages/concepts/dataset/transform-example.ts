import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
await dataset.transform({
    filename: "ecommmerce",
    format: "json",
})
`

export const TRANSFORM_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Transform Ecommerce dataset", es: "Transformar dataset Ecommerce" },
  code: code,
  language: CodeLanguage.Typescript,
})

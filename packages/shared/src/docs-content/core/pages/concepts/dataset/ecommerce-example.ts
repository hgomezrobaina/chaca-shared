import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
dataset.export({
    filename: "ecommmerce",
    format: "json",
    location: "data",
    verbose: false
})
`

export const ECOMMERCE_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Export Ecommerce dataset", es: "Exportar dataset de Ecommerce" },
  code: code,
  language: CodeLanguage.Typescript,
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
await schema.object()

// result
{
    sizes: ["S", "L", "L"]
}
`

export const ENUM_RESULT_BLOCK = new CodeExample({
  title: {
    en: "Product sizes as enum result",
    es: "Resultado de la generación de las tallas de un producto",
  },
  code: code,
  language: CodeLanguage.Typescript,
})

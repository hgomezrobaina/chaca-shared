import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    documents: () => number | Promise<number>
}
`

export const SCHEMA_COUNT_FUNCTION_DEFINITION_BLOCK = new CodeExample({
  title: {
    en: "Dataset schea count definition",
    es: "Definición de la cantidad de documentos a generar de un schema",
  },
  code: code,
  language: CodeLanguage.Typescript,
})

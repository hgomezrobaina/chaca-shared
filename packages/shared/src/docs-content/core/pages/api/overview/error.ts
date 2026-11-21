import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    time: "2024-09-27T14:41:52Z",
    path: "/api/schema",
    error: "Too Many Requests",
    status: 429
}
`

export const ERROR_BLOCK = new CodeExample({
  title: { en: "Error response structure", es: "Estructura del mensaje de error" },
  code: code,
  language: CodeLanguage.Typescript,
})

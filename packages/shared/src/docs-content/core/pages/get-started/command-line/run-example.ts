import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca [command] [...options]
`

export const RUN_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Run example", es: "Ejemplo de ejecución" },
  code: code,
  language: CodeLanguage.Bash,
})

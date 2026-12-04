import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca json --config ./config.js --filename users --seed 42
`

export const CLI_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Command line", es: "Línea de comandos" },
  code: code,
  language: CodeLanguage.Bash,
})

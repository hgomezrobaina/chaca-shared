import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
npx chaca json --filename user --output data --config scripts/users.js --count 10
`

export const EXAMPLE_COMMAND_BLOCK = new CodeExample({
  title: { en: "Json command usage", es: "Uso del comando json" },
  code: code,
  language: CodeLanguage.Bash,
})

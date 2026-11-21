import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
npx chaca [command] --help 
`

export const HELP_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Command help", es: "Ayuda acerca de un comando" },
  code: code,
  language: CodeLanguage.Bash,
})

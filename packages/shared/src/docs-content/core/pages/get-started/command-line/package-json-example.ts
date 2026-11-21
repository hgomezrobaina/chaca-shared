import { CodeExample, CodeLanguage } from "@chacajs/content-model"

const code = `
{
    "type": "commonjs"
}
`

export const PACKAGE_JSON_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "package.json", es: "package.json" },
  code: code,
  language: CodeLanguage.Json,
})

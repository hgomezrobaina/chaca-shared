import { CodeExample, CodeLanguage } from "@chacajs/content-model"

const code = `
await userSchema.export(3, {
    filename: 'user',
    format: 'json',
    location: 'data'
})
`

export const EXPORT_USER_SCHEMA_BLOCK = new CodeExample({
  title: { en: "Export user schema", es: "Exportar schema user" },
  code: code,
  language: CodeLanguage.Javascript,
})

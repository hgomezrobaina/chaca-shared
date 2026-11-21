import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `await dataset.export({
  filename: "data",
  location: "./data",
  format: "sqlite", // or "mysql"
})`

export const SQL_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Export to SQLite or MySQL", es: "Exportar a SQLite o MySQL" },
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'csv'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'csv',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Csv format definition", es: "Definición del formato csv" },
  code: code,
  language: CodeLanguage.Typescript,
})

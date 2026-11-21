import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'json'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'json',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Json format definition", es: "Definición del formato json" },
  code: code,
  language: CodeLanguage.Typescript,
})

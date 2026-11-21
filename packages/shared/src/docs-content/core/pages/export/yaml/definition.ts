import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'yaml'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'yaml',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Yaml format definition", es: "Definición para el formato yaml" },
  code: code,
  language: CodeLanguage.Typescript,
})

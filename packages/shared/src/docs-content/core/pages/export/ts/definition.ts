import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'typescript'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'typescript',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Typescript format definition", es: "Definición del formato typescript" },
  code: code,
  language: CodeLanguage.Typescript,
})

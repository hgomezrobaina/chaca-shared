import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'java'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'java',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Java format definition", es: "Definición del formato java" },
  code: code,
  language: CodeLanguage.Typescript,
})

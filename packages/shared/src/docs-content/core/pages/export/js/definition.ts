import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'javascript'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'javascript',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Javascript format definition", es: "Definición del formato javascript" },
  code: code,
  language: CodeLanguage.Typescript,
})

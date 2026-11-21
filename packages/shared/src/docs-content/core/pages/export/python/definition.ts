import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: 'python'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: 'python',
        zip: false
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Python format definition", es: "Definición del formato python" },
  code: code,
  language: CodeLanguage.Typescript,
})

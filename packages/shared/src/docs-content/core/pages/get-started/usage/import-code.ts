import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
import { chaca, modules } from 'chaca'

// generate simple value
const id = modules.id.uuid()

// define a schema
const schema = chaca.schema({
    id: chaca.sequence()
})
`

export const IMPORT_CODE_BLOCK = new CodeExample({
  title: { en: "Use Chaca", es: "Uso de Chaca" },
  code: code,
  language: CodeLanguage.Typescript,
})

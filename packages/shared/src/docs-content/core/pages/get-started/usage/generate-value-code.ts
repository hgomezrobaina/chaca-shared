import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
import { chaca, modules } from 'chaca'

// generate simple value
const id = modules.id.uuid()

// generate a simple value with arguments
const numberLowerThan5 = modules.datatype.int({ max: 5 })
`

export const GENERATE_VALUE_CODE_BLOCK = new CodeExample({
  title: { en: "Generate module value", es: "Generar los valores de un módulo" },
  code: code,
  language: CodeLanguage.Typescript,
})

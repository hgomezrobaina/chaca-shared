import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
import { chaca, modules } from 'chaca'

const schema = chaca.schema({
    // simple definition
    id: () => modules.id.uuid(),

    // object definition
    images: {
        type: () => modules.image.people(),
        isArray: {
            min: 2,
            max: 10
        },
        possibleNull: 0.5
    }
})
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "schema.js", es: "schema.js" },
  code: code,
  language: CodeLanguage.Typescript,
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
import { chaca, modules } from 'chaca'

const userSchema = chaca.schema({ ... })

const postSchema = chaca.schema({ ... })

const dataset = chaca.dataset([
  {
      name: 'User',
      schema: userSchema,
      documents: 5
  },
  {
      name: 'Post',
      schema: postSchema,
      documents: 30
  }
])

// transform 50 user schema documents to json syntax
userSchema.transform(50, {
  filename: 'user',
  format: 'json'
})

// transform dataset data to postgresql syntax
dataset.transform({
  filename: 'dataset',
  format: 'postgresql'
})
`

export const TRANSFORM_EXAMPLE_CODE_BLOCK = new CodeExample({
  title: { en: "Transform blog dataset", es: "Transformar dataset Blog" },
  code: code,
  language: CodeLanguage.Typescript,
})

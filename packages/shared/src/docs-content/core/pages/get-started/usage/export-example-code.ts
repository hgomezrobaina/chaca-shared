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

// export 50 user schema documents on a json file
await userSchema.export(50, {
  filename: 'user',
  location: 'data/folder',
  format: 'json'
})

// export dataset data on a postgresql file
await dataset.export({
  filename: 'blog',
  location: 'data/folder',
  format: 'postgresql'
})
`

export const EXPORT_EXAMPLE_CODE_BLOCK = new CodeExample({
  title: { en: "Export Blog dataset", es: "Exportar dataset Blog" },
  code: code,
  language: CodeLanguage.Javascript,
})

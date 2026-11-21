import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
import { chaca, modules } from 'chaca'

const userSchema = chaca.schema({
  id: chaca.key(chaca.sequence()),
  username: () => modules.internet.username(),
  image: () => modules.image.people(),
  email: () => modules.internet.email()
})

const postSchema = chaca.schema({
  id: chaca.key(chaca.sequence()),
  title: () => modules.lorem.sentence(),
  content: () => modules.lorem.paragraphs(),
  user_id: chaca.ref('User.id')
})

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
  `

const alt = `
import { chaca, modules } from 'chaca'

const userSchema = chaca.schema({
  id: chaca.key(chaca.sequence()),
  username: () => modules.internet.username(),
  image: () => modules.image.people(),
  email: () => modules.internet.email(),
  posts: {
    type: chaca.ref('Post.id', { unique: true }),
    isArray: {
      min: 0,
      max: 5
    }
  }
})

const postSchema = chaca.schema({
  id: chaca.key(chaca.sequence()),
  title: () => modules.lorem.sentence(),
  content: () => modules.lorem.paragraphs(),
})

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
  `

export const USER_AND_POST_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Define blog dataset", es: "Definición del dataset Blog" },
  code,
  language: CodeLanguage.Javascript,
})

export const ALTERNATIVE_USER_AND_POST_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Define blog dataset", es: "Definición del dataset Blog" },
  code: alt,
  language: CodeLanguage.Javascript,
})

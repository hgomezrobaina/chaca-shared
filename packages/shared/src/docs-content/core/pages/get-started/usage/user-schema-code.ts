import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const js = `
import { chaca, modules } from 'chaca'

const schema = chaca.schema({
  id: chaca.sequence(),
  username: () => modules.internet.username(),
  image: () => modules.image.people(),
  email: () => modules.internet.email()
})
`

const ts = `
import { chaca, modules } from 'chaca'

interface User {
  id: string,
  username: string,
  image: string,
  email: string
}

const schema = chaca.schema<User>({
  id: chaca.sequence(),
  username: () => modules.internet.username(),
  image: () => modules.image.people(),
  email: () => modules.internet.email()
})
`

const sections: CodeTab[] = [
  new CodeTab({ code: js, language: CodeLanguage.Javascript, title: { es: "JS", en: "JS" } }),
  new CodeTab({ code: ts, language: CodeLanguage.Typescript, title: { es: "TS", en: "TS" } }),
]

export const USER_SCHEMA_CODE_BLOCK = new CodeTabs(sections)

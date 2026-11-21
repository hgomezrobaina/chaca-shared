import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const js = `
import { chaca, modules } from 'chaca'

const schema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    username: () => modules.internet.username(),
    email: () => modules.internet.email(),
    password: () => modules.internet.password({ len: 8 }),
    image: () => modules.image.people(),
    age: () => modules.datatype.int({ min: 18, max: 100 })
})
`

const ts = `
import { chaca, modules } from 'chaca'

interface User {
    id: number
    username: string
    email: string
    password: string
    image: string
    age: number
}

const schema = chaca.schema<User>({
    id: chaca.key(chaca.sequence()),
    username: () => modules.internet.username(),
    email: () => modules.internet.email(),
    password: () => modules.internet.password({ len: 8 }),
    image: () => modules.image.people(),
    age: () => modules.datatype.int({ min: 18, max: 100 })
})
`

const sections: CodeTab[] = [
  new CodeTab({ language: CodeLanguage.Javascript, code: js, title: { en: "JS", es: "js" } }),
  new CodeTab({ code: ts, language: CodeLanguage.Typescript, title: { en: "TS", es: "TS" } }),
]

export const USER_SCHEMA_DEFINITION_BLOCK = new CodeTabs(sections)

import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.sequence(),
    username: () => modules.internet.username(),
    image: {
        type: () => modules.image.people(),
        possibleNull: 0.5
    }
})
`

const sqlCode = `
CREATE TABLE Data (
    id INTEGER NOT NULL,
    username VARCHAR(255) NOT NULL,
    image VARCHAR(255)
)
`

export const NULL_TRANFORMATION_BLOCK = new CodeTabs([
  new CodeTab({
    code: code,
    language: CodeLanguage.Typescript,
    title: { en: "Schema definition", es: "Definición de un schema" },
  }),
  new CodeTab({ code: sqlCode, language: CodeLanguage.Sql, title: { en: "SQL", es: "SQL" } }),
])

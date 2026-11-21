import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence())
})
`

const sqlCode = `
CREATE TABLE DATA (
    id INTEGER NOT NULL,
    PRIMARY_KEY (id)
)
`

export const KEY_TRANSFORMATION_BLOCK = new CodeTabs([
  new CodeTab({
    code: code,
    language: CodeLanguage.Typescript,
    title: { en: "Schema definition", es: "Definición de un schema" },
  }),
  new CodeTab({ code: sqlCode, language: CodeLanguage.Sql, title: { en: "SQL", es: "SQL" } }),
])

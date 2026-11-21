import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    users: {
        type: chaca.schema({ 
            id: chaca.key(chaca.sequence()),
            username: () => modules.internet.username(),
            email: () => modules.internet.email()
        }),
        isArray: 5
    }
})
`

const sqlCode = `
CREATE TABLE Data (
    id INTEGER NOT NULL,
    PRIMARY KEY (id)
)

CREATE TABLE Users (
    id INTEGER PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL
    data_id INTEGER NOT NULL REFERENCES Data (id),
)
`

export const OBJECT_TRANFORMATION_BLOCK = new CodeTabs([
  new CodeTab({
    code: code,
    language: CodeLanguage.Typescript,
    title: { en: "Schema definition", es: "Definición de un schema" },
  }),
  new CodeTab({ code: sqlCode, language: CodeLanguage.Sql, title: { en: "SQL", es: "SQL" } }),
])

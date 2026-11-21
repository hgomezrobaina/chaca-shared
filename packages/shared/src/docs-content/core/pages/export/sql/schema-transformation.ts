import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    user: chaca.schema({
        username: () => modules.internet.username(),
        age: () => modules.datatype.int({ min: 15, max: 100 })
    })
})
`

const sqlCode = `
CREATE TABLE Data (
    id INTEGER NULL,
    PRIMARY KEY (id)
)

CREATE TABLE User (
    id INTEGER PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL,
    data_id INTEGER NOT NULL REFERENCES Data(id)
)
`

export const SCHEMA_TRANSFORMATION_BLOCK = new CodeTabs([
  new CodeTab({
    code: code,
    language: CodeLanguage.Typescript,
    title: { en: "Schema definition", es: "Definición de un schema" },
  }),
  new CodeTab({ code: sqlCode, language: CodeLanguage.Sql, title: { en: "SQL", es: "SQL" } }),
])

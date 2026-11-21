import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence())
    numbers: {
        type: () => modules.datatype.int({ min: 0, max: 10 }),
        isArray: 5
    }
})
`

const sqlCode = `
CREATE TABLE Data (
    id INTEGER NOT NULL,
    PRIMARY KEY (id)
)

CREATE TABLE Numbers (
    id INTEGER NOT NULL,
    value INTEGER NOT NULL,
    data_id INTEGER NOT NULL REFERENCES Data (id)
)
`

export const ARRAY_TRANSFORMATION_BLOCK = new CodeTabs([
  new CodeTab({
    code: code,
    language: CodeLanguage.Typescript,
    title: { en: "Schema definition", es: "Definición de un schema" },
  }),
  new CodeTab({ code: sqlCode, language: CodeLanguage.Sql, title: { en: "SQL", es: "SQL" } }),
])

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = ` 
const productSchema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    name: () => modules.lorem.words(),
    content: () => modules.lorem.paragraphs(),
    userId: chaca.ref("User.id") 
})   
`

export const PRODUCT_SCHEMA_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Product schema definition", es: "Definición del schema Product" },
  code: code,
  language: CodeLanguage.Typescript,
})

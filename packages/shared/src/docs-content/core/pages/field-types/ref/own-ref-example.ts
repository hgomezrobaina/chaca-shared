import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    parentId: chaca.ref('Category.id')
})

const dataset = chaca.dataset([
    {
        name: "Category",
        schema: schema,
        documents: 10
    }
])
  `

export const OWN_REF_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Category schema definition", es: "Definición del schema Category" },
  code: code,
  language: CodeLanguage.Typescript,
})

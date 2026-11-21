import { CodeLanguage, CodeSnippet } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    parentId: chaca.ref('Category.id')
})

const dataset = chaca.dataset([
    {
        name: "Category",
        schema: schema,
        documents: 5
    }
])

await dataset.generate()

/*
{
    Category: [
        { id: 1, parent: null },
        { id: 2, parent: 1 },
        { id: 3, parent: 1 },
        { id: 4, parent: 2 },
        { id: 5, parent: 3 }
    ]
}
*/
`

export const FIRST_NULL_EXAMPLE_BLOCK = new CodeSnippet({
  code: code,
  language: CodeLanguage.Typescript,
})

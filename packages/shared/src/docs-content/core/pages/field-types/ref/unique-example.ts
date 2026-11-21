import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const userSchema = chaca.schema({
    id: chaca.key(chaca.sequence())
})

const workerSchema = chaca.schema({
    id: chaca.ref("User.id", { unique: true })
})

const dataset = chaca.dataset([
    {
        name: "User",
        documents: 3,
        schema: userSchema
    },
    {
        name: "Worker",
        documents: 3,
        schema: workerSchema
    }
])

await dataset.generate()

// result
{
    User: [{ id: 1 }, { id: 2 }, { id: 3 }],
    Worker: [{ id: 3 }, { id: 1 }, { id: 2 }] 
}
`

export const UNIQUE_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Unique reference example", es: "Ejemplo de referencias únicas" },
  code: code,
  language: CodeLanguage.Typescript,
})

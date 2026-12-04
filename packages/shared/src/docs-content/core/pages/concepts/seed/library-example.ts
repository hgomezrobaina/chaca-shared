import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: () => modules.id.uuid(),
    name: () => modules.person.fullName(),
})

// the same seed always gives the same documents
const first = await schema.array(10, { seed: 42 })
const second = await schema.array(10, { seed: 42 }) // equal to \`first\`

// it works the same in a dataset
const dataset = chaca.dataset([{ name: "User", documents: 10, schema }])
const data = await dataset.generate({ seed: 42 })

// and in every way of exporting the data
await dataset.export({ filename: "users", format: "json", seed: 42 })
`

export const LIBRARY_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Using a seed", es: "Usar una semilla" },
  code: code,
  language: CodeLanguage.Typescript,
})

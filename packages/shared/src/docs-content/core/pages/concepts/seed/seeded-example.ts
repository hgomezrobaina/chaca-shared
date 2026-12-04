import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const seeded = chaca.seeded({ seed: 42 })

// everything the instance generates is reproducible,
// including the \`modules\` called outside of a schema
seeded.modules.person.fullName() // always the same name

const schema = seeded.schema({
    name: ({ modules }) => modules.person.fullName(),
})

await schema.array(5) // always the same five documents
`

export const SEEDED_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "A seeded instance", es: "Una instancia con semilla" },
  code: code,
  language: CodeLanguage.Typescript,
})

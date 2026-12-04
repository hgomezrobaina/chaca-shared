import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    // reproducible: \`modules\` comes from the field props
    name: async ({ modules }) => {
        await somethingAsync()

        return modules.person.fullName() // still seeded after the await
    },
})
`

export const CUSTOM_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Custom fields", es: "Campos custom" },
  code: code,
  language: CodeLanguage.Typescript,
})

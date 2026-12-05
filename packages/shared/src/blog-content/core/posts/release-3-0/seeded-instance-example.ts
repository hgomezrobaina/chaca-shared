import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca } from "chaca"

const a = chaca.seeded({ seed: 7 })
const b = chaca.seeded({ seed: 7 })

a.modules.person.firstName() === b.modules.person.firstName() // true`

export const SEEDED_INSTANCE_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "An isolated seeded instance", es: "Una instancia aislada con semilla" },
})

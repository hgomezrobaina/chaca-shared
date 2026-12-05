import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca, modules } from "chaca"

const customer = chaca.schema({
  id: () => modules.id.uuid(),
  name: () => modules.person.fullName(),
  age: () => modules.datatype.int({ min: 18, max: 90 }),
})

const first = await customer.array(10, { seed: 42 })
const second = await customer.array(10, { seed: 42 })
// first and second are deep-equal`

export const SEED_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "The same seed, the same data", es: "La misma semilla, los mismos datos" },
})

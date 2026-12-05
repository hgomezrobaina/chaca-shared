import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca, modules } from "chaca"

const before = chaca.schema({
  name: () => modules.person.fullName(),
  age: () => modules.datatype.int({ min: 18, max: 90 }),
})

const after = chaca.schema({
  name: () => modules.person.fullName(),
  email: () => modules.internet.email(),
  age: () => modules.datatype.int({ min: 18, max: 90 }),
})

const [a] = await before.array(1, { seed: 42 })
const [b] = await after.array(1, { seed: 42 })
// a.name === b.name and a.age === b.age: the new field takes its own stream`

export const STABLE_FIELDS_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: {
    en: "Adding a field leaves the others where they were",
    es: "Añadir un campo no mueve los demás",
  },
})

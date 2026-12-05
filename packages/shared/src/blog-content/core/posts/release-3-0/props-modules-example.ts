import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca } from "chaca"

const loadRate = async () => 1.21

const invoice = chaca.schema({
  total: async ({ modules }) => {
    const rate = await loadRate()
    // after the await, use the modules from the props: they stay seeded
    return modules.datatype.float({ min: 10, max: 500, precision: 2 }) * rate
  },
})`

export const PROPS_MODULES_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: {
    en: "The modules of the props, after an await",
    es: "Los modules de las props, después de un await",
  },
})

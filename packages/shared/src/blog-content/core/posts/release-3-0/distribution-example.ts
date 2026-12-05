import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca, modules } from "chaca"

const order = chaca.schema({
  total: () => modules.distribution.logNormal({ mean: 3, standardDeviation: 0.5 }),
  items: () => modules.distribution.poisson({ lambda: 3 }),
  deliveryDays: () => modules.distribution.geometric({ probability: 0.4 }),
})`

export const DISTRIBUTION_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Values that are not uniform", es: "Valores que no son uniformes" },
})

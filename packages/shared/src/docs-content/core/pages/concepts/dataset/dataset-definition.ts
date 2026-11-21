import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.dataset(schemas: DatasetSchema[]) => Dataset
`

export const DATASET_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Dataset definition", es: "Definició de un Dataset" },
  code: code,
  language: CodeLanguage.Typescript,
})

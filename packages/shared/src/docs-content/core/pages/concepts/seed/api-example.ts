import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
POST /api/v1/schema/10

{
    "schema": {
        "id": { "type": "module", "module": "id.uuid" },
        "name": { "type": "module", "module": "person.full_name" }
    },
    "seed": 42
}
`

export const API_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "REST API", es: "API REST" },
  code: code,
  language: CodeLanguage.Json,
})

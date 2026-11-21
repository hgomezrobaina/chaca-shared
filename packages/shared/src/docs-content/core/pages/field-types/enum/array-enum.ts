import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    category: {
        type: chaca.enum(["Comedy", "Horror", "Animation", "Musical"]),
        isArray: 3
    }
})

await schema.object()

// result
{
    category: ["Comedy", "Animation", "Animation"]
}
`

export const ARRAY_ENUM_BLOCK = new CodeExample({
  title: { en: "Enum array field example", es: "Ejemplo de un campo enum como un arreglo" },
  code: code,
  language: CodeLanguage.Typescript,
})

import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    sizes: {
        type: chaca.enum(["S", "L", "XL", "2XL", "3XL"]),
        isArray: {
            min: 1, 
            max: 4
        }
    }
})
`

export const ENUM_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Product sizes as enum", es: "Tallas de un producto con un campo enum" },
  code: code,
  language: CodeLanguage.Typescript,
})

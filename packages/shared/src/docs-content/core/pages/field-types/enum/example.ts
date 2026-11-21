import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const ticketSchema = chaca.schema({
    status: chaca.enum(["Open", "In progress", "Pending", "On hold", "Resolved", "Closed"])
})

await ticketSchema.array(3)

// result
[
    { status: "Open" },
    { status: "Resolved" },
    { status: "Pending" }
]
`

export const EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Enum ticket status example", es: "Estado de un ticket con un campo enum" },
  code: code,
  language: CodeLanguage.Typescript,
})

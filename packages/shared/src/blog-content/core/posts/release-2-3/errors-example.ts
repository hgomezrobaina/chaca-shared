import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca, Errors } from "chaca"

const schema = chaca.schema({
  email: () => {
    throw new Error("faker.internet.emial is not a function")
  },
})

try {
  await schema.object()
} catch (error) {
  if (error instanceof Errors.FieldGenerationError) {
    error.fieldRoute
    // "Schema.email"

    error.message
    // "On field 'Schema.email' (document 0), while generating its value.
    //  faker.internet.emial is not a function"

    error.originalError
    // the original Error thrown by the function
  }
}`

export const ERRORS_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Catching a field error", es: "Capturar el error de un campo" },
})

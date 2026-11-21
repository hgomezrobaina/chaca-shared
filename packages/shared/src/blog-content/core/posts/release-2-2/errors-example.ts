import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { Errors } from "chaca"

try {
  await schema.export(/* ... */)
} catch (e) {
  if (e instanceof Errors.TryRefANoKeyFieldError) {
    /* handle the specific error */
  }
  if (e instanceof Errors.ChacaError) {
    /* catch-all for any chaca error */
  }
}`

export const ERRORS_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Handling chaca errors", es: "Manejo de errores de chaca" },
})

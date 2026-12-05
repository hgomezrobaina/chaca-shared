import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { modules, Language } from "chaca"
import { es } from "chaca/locale/es"

modules.date.month({ language: Language.Spanish }) // "March": es is not registered yet

modules.registerLocale(es)

modules.date.month({ language: Language.Spanish }) // "febrero"
modules.person.fullName({ language: Language.Spanish }) // "Dorotea Tejeda Alcaraz"`

export const LOCALE_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Registering Spanish", es: "Registrar el español" },
})

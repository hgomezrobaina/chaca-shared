import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { chaca, modules } from "chaca"

const schema = chaca.schema({
  id: chaca.key(() => modules.id.uuid()),
  name: () => modules.person.firstName(),
})

const [file] = await schema.transform(50, {
  filename: "users",
  format: "json",
})

// file.filename -> "users.json"
// file.content  -> serialized string, ready to download or display`

export const TRANSFORM_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Serialize data in memory", es: "Serializar datos en memoria" },
})

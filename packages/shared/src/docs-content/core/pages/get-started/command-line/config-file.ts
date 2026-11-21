import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const { chaca, modules } = require("chaca")

module.exports = chaca.schema({
  id: () => modules.id.uuid(),
  username: () => modules.internet.username(),
  image: { type: () => modules.image.people(), possibleNull: 0.5 },
})
`

export const CONFIG_FILE_BLOCK = new CodeExample({
  title: { en: "build-users.js", es: "build-users.js" },
  code: code,
  language: CodeLanguage.Javascript,
})

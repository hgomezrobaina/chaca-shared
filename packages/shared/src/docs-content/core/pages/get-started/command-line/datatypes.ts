import {
  BulletList,
  CodeLanguage,
  CodeSnippet,
  ListEntry,
  PageLink,
  Text,
} from "../../../../../content-model"
import { DATASET, SCHEMA } from "../../concepts/concepts-section"

const schemaCode = `
const { chaca, modules } = require("chaca")

module.exports = chaca.schema({
  id: () => modules.id.uuid(),
  username: () => modules.internet.username(),
  image: { type: () => modules.image.people(), possibleNull: 0.5 },
})
`

const datasetCode = `
const { chaca, modules } = require("chaca");

const USER_SCHEMA = chaca.schema({
  id: chaca.key(() => modules.id.uuid()),
  username: () => modules.internet.username(),
});

const POST_SCHEMA = chaca.schema({
  id: chaca.key(() => modules.id.uuid()),
  title: () => modules.lorem.words(),
  user: chaca.ref("User.id"),
});

module.exports = chaca.dataset([
  { name: "User", schema: USER_SCHEMA, documents: 3 },
  { name: "Post", schema: POST_SCHEMA, documents: 10 },
]);
`

export const DATATYPES_BLOCK = new BulletList([
  new ListEntry({
    nodes: [
      new Text({ es: "Un ", en: "A " }),
      new PageLink({ target: () => SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
      new Text({ es: " de la siguiente forma:", en: " defined as follows:" }),
    ],
    blocks: [new CodeSnippet({ code: schemaCode, language: CodeLanguage.Javascript })],
  }),
  new ListEntry({
    nodes: [
      new Text({ es: "Un ", en: "A " }),
      new PageLink({ target: () => DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
      new Text({ es: " de la siguiente forma:", en: " defined as follows:" }),
    ],
    blocks: [new CodeSnippet({ code: datasetCode, language: CodeLanguage.Javascript })],
  }),
])

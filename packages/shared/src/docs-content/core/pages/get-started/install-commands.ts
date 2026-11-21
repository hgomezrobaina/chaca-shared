import { CodeLanguage, CodeTab, CodeTabs } from "../../../../content-model"

const NPM_CMD = "npm install chaca -D"
const YARN_CMD = "yarn add chaca --dev"

const sections: CodeTab[] = [
  new CodeTab({ code: NPM_CMD, title: { es: "npm", en: "npm" }, language: CodeLanguage.Bash }),
  new CodeTab({ code: YARN_CMD, title: { es: "yarn", en: "yarn" }, language: CodeLanguage.Bash }),
]

export const INSTALL_COMMANDS_BLOCK = new CodeTabs(sections)

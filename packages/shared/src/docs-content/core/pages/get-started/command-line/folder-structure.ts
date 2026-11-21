import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
.
├── data/
├── scripts/
│   └── build-users.js
├── package.json
└── ...
`

export const FOLDER_STRUCTURE_BLOCK = new CodeExample({
  title: { en: "Folder structure", es: "Estructura de carpetas" },
  code: code,
  language: CodeLanguage.Bash,
})

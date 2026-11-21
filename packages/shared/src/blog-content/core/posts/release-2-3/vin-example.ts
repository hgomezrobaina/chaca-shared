import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `import { modules } from "chaca"

modules.vehicle.vin()
// '1HGBH41JXMN109186'

modules.vehicle.vin({ year: 2018 })
// 'WBA5A5C50JD123456'`

export const VIN_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "Generating a VIN", es: "Generar un VIN" },
})

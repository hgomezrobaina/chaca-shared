import { Param, Text } from "@chacajs/content-model"

export function FORMAT(def: string): Param {
  return {
    name: "format",
    description: [new Text({ es: "Formato del color a generar", en: "Color format" })],
    params: [],
    required: false,
    types: ["'css'", "'binary'", "'hex'"],
    default: `'${def}'`,
  }
}

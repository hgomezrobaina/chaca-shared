import { Param, Text } from "../../../../../content-model"

export function TYPE(t: string): Param {
  return {
    name: "type",
    description: [new Text({ es: "Indica el tipo de campo", en: "Indicates the field type" })],
    params: [],
    required: true,
    types: [`'${t}'`],
  }
}

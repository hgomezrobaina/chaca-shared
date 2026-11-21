import { CommonType, PageLink, Param, Text } from "../../../../../../content-model"
import { REPLACE_SYMBOLS } from "../../../get-started/utils/replace-symbols"
import { UTILS } from "../../../get-started/utils"

export const ZIP_PARAMS: Param[] = [
  {
    name: "format",
    description: [
      new Text({
        es: "Formato del código utilizando la definición de ",
        en: "Code format using the definition of ",
      }),
      new PageLink({
        target: () => UTILS,
        anchor: () => REPLACE_SYMBOLS,
        text: [new Text({ es: "utils.replaceSymbols", en: "utils.replaceSymbols" })],
      }),
    ],
    params: [],
    required: false,
    types: [CommonType.String],
  },
]

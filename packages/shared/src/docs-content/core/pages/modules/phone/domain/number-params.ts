import { CommonType, PageLink, Param, Text } from "../../../../../../content-model"
import { REPLACE_SYMBOLS } from "../../../get-started/utils/replace-symbols"
import { UTILS } from "../../../get-started/utils"

export const NUMBER_PARAMS: Param[] = [
  {
    name: "format",
    description: [
      new Text({
        es: "Formato del número telefónico utilizando la estructura de símbolos ",
        en: "Phone number format using the ",
      }),
      new PageLink({
        target: () => UTILS,
        anchor: () => REPLACE_SYMBOLS,
        text: [new Text({ es: "utils.replaceSymbols", en: "utils.replaceSymbols" })],
      }),
      new Text({ es: "", en: " symbol structure" }),
    ],
    params: [],
    required: false,
    types: [CommonType.String],
  },
]

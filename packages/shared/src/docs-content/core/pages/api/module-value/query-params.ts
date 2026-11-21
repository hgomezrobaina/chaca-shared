import {
  CommonType,
  Literal,
  Localized,
  PageLink,
  Param,
  ParamsTable,
  Text,
} from "../../../../../content-model"
import { API_ID } from "../../modules/overview"
import { OVERVIEW } from "../../modules/modules-section"

const params: Param[] = [
  {
    name: "section",
    description: [
      new Text({ es: "", en: "Section " }),
      new PageLink({
        target: () => OVERVIEW,
        anchor: () => API_ID,
        text: [new Text({ es: "Api id", en: "api id" })],
      }),
      new Text({ es: " de la sección en la que se encuentra el ", en: " in which " }),
      new PageLink({ target: () => OVERVIEW, text: [new Text({ es: "módulo", en: "module" })] }),
      new Text({ es: " a elegir", en: " is located" }),
    ],
    params: [],
    required: true,
    types: [CommonType.String],
  },
  {
    name: "module",
    description: [
      new Localized({
        es: [
          new PageLink({
            target: () => OVERVIEW,
            anchor: () => API_ID,
            text: [new Literal("Api id")],
          }),
          new Literal(" del "),
          new PageLink({ target: () => OVERVIEW, text: [new Literal("módulo")] }),
          new Literal(" del cual se generará el valor"),
        ],
        en: [
          new PageLink({ target: () => OVERVIEW, text: [new Literal("Module")] }),
          new Literal(" "),
          new PageLink({
            target: () => OVERVIEW,
            anchor: () => API_ID,
            text: [new Literal("api id")],
          }),
          new Literal(" from which the value will be generated"),
        ],
      }),
    ],
    params: [],
    required: true,
    types: [CommonType.String],
  },
]

export const QUERY_PARAMS_BLOCK = new ParamsTable(params)

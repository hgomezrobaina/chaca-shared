import {
  CommonType,
  InlineCode,
  PageLink,
  Param,
  ParamsTable,
  Text,
} from "../../../../../content-model"
import { API_ID } from "../../modules/overview"
import { OVERVIEW } from "../../modules/modules-section"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS, IS_KEY_PARAM } = API_PARAMS

const params: Param[] = [
  TYPE("module"),
  {
    name: "module",
    description: [
      new Text({
        es: "Módulo de Chaca que será utilizado para generar el valor del campo en cada documento. Esta definición está compuesta por las ",
        en: "Chaca module that will be used to generate the field value in each document. This definition is composed by the ",
      }),
      new PageLink({
        target: () => OVERVIEW,
        anchor: () => API_ID,
        text: [new Text({ es: "api id", en: "api id" })],
      }),
      new Text({
        es: " de la sección y del módulo separadas por un ",
        en: " of the section and the module separated by a ",
      }),
      new InlineCode("."),
      new Text({ es: ". Por ejemplo: ", en: ". For example: " }),
      new InlineCode("internet.username"),
    ],
    params: [],
    required: true,
    types: [CommonType.String],
  },
  ...COMMON_PARAMS,
  IS_KEY_PARAM,
]

export const MODULE_PARAMS_BLOCK = new ParamsTable(params)

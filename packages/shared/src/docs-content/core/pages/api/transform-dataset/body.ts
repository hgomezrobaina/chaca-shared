import { InlineCode, PageLink, Param, ParamsTable, Text } from "../../../../../content-model"
import { BODY as DATASET_BODY, API_DATASET } from "../dataset"
import { DATASET as DATASET_CONCEPT } from "../../concepts/concepts-section"
import { API_PARAMS } from "../../../../constants/api-params"

const { FILENAME_PARAM, FORMAT_PARAM, SEED_PARAM } = API_PARAMS

const schemasParam: Param = {
  name: "schemas",
  description: [
    new Text({ es: "Objeto con la definición del ", en: "Object with the " }),
    new PageLink({
      target: () => DATASET_CONCEPT,
      text: [new Text({ es: "dataset", en: "dataset" })],
    }),
    new Text({
      es: ". Se define de la misma forma que la propiedad ",
      en: " definition. It is defined in the same way as the ",
    }),
    new InlineCode("schemas"),
    new Text({
      es: " del cuerpo de la ruta ",
      en: " property of the ",
    }),
    new PageLink({
      target: () => API_DATASET,
      anchor: () => DATASET_BODY,
      text: [new Text({ es: "api/dataset", en: "api/dataset" })],
    }),
    new Text({ es: "", en: " route body" }),
  ],
  params: [],
  required: true,
  types: [],
}

const params: Param[] = [
  FILENAME_PARAM,
  FORMAT_PARAM,
  {
    name: "generation",
    description: [
      new Text({
        es: "Objeto con la definición de lo que se genera y, opcionalmente, su semilla",
        en: "Object with the definition of what is generated and, optionally, its seed",
      }),
    ],
    params: [schemasParam, SEED_PARAM],
    required: true,
    types: [],
  },
]

export const BODY_BLOCK = new ParamsTable(params)

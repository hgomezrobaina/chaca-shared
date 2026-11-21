import { PageLink, Param, Text } from "@chacajs/content-model"
import { DATASET, DATASET_STORE, SCHEMA } from "../core/pages/concepts/concepts-section"

export const CURRENT_FIELDS_PARAM: Param = {
  types: ["any"],
  description: [
    new Text({
      es: "Objeto con los campos creados del documento hasta ese momento",
      en: "Object with the fields created in the document until that point",
    }),
  ],
  name: "currentFields",
  params: [],
  required: false,
}

export const DATASET_STORE_PARAM: Param = {
  types: ["DatasetStore"],
  description: [
    new Text({
      es: "Clase que contiene el estado actual del ",
      en: "Store containing the current ",
    }),
    new PageLink({
      target: () => DATASET,
      newTab: true,
      text: [new Text({ es: "dataset", en: "dataset" })],
    }),
    new Text({ es: " para acceder a datos de otros ", en: " state to access data from other " }),
    new PageLink({
      target: () => SCHEMA,
      newTab: true,
      text: [new Text({ es: "schemas", en: "schemas" })],
    }),
    new Text({ es: ". ", en: ". " }),
    new PageLink({
      target: () => DATASET_STORE,
      newTab: true,
      text: [
        new Text({
          es: "Leer más sobre la Dataset Store",
          en: "Read more about the Dataset Store",
        }),
      ],
    }),
  ],
  name: "store",
  params: [],
  required: false,
}

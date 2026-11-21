import { BulletList, ListEntry, PageLink, Text } from "../../../../../content-model"
import { MODULE_VALUE } from "../module-value"
import { SCHEMA_OBJECT } from "../schema-object"
import { SCHEMA_ARRAY } from "../schema-array"
import { API_DATASET } from "../dataset"
import { TRANSFORM_SCHEMA } from "../transform-schema"
import { TRANSFORM_DATASET } from "../transform-dataset"

export const FEATURES_BLOCK = new BulletList([
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => MODULE_VALUE,
        text: [
          new Text({
            es: "Generar un valor proveniente de un módulo",
            en: "Generate a module value",
          }),
        ],
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => SCHEMA_OBJECT,
        text: [
          new Text({
            es: "Generar un objeto al definir un schema",
            en: "Generate a schema object",
          }),
        ],
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => SCHEMA_ARRAY,
        text: [
          new Text({
            es: "Generar un arreglo de objetos al definir un schema",
            en: "Generate a schema documents array",
          }),
        ],
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => API_DATASET,
        text: [new Text({ es: "Generar datos de un dataset", en: "Generate dataset data" })],
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => TRANSFORM_SCHEMA,
        text: [new Text({ es: "Transformar datos de un schema", en: "Transform schema data" })],
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new PageLink({
        target: () => TRANSFORM_DATASET,
        text: [new Text({ es: "Transformar datos de un dataset", en: "Transform dataset data" })],
      }),
    ],
  }),
])

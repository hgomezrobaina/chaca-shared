import { WebParam } from "../../core/web-param"
import { YAML_PARAMS } from "../yaml-params"

const { SORT_KEYS, LINE_WIDTH } = YAML_PARAMS

export const WEB_SORT_KEYS: WebParam = {
  description: SORT_KEYS.description,
  title: { en: "Sort keys", es: "Ordenar propiedades" },
}

export const WEB_LINE_WIDTH: WebParam = {
  description: LINE_WIDTH.description,
  title: { en: "Line width", es: "Ancho de línea" },
}

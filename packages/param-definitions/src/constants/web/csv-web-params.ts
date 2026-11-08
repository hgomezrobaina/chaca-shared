import { WebParam } from "../../core/web-param"
import { CSV_PARAMS } from "../csv-params"

const { EXPAND_ARRAY_OBJECTS, EXPAND_NESTED_OBJECTS, SORT_HEADER, UNWIND_ARRAYS } = CSV_PARAMS

export const WEB_EXPAND_ARRAY_OBJECTS: WebParam = {
  description: EXPAND_ARRAY_OBJECTS.description,
  title: { en: "Expand array objects", es: "Expand array objects" },
}

export const WEB_EXPAND_NESTED_OBJECTS: WebParam = {
  description: EXPAND_NESTED_OBJECTS.description,
  title: { en: "Expand nested objects", es: "Expand nested objects" },
}

export const WEB_SORT_HEADER: WebParam = {
  description: SORT_HEADER.description,
  title: { en: "Sort header", es: "Sort header" },
}

export const WEB_UNWIND_ARRAYS: WebParam = {
  description: UNWIND_ARRAYS.description,
  title: { en: "Unwind arrays", es: "Unwind arrays" },
}

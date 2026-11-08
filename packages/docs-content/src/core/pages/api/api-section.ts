/**
 * Las páginas de la sección, en un solo sitio para quien las enlaza.
 *
 * Aquí no se construye la sección: eso vive en `constants/docs.ts`. Si este archivo creara el
 * `DocSection`, pedirle una página desde los datos de otra lo obligaría a tener listas todas las
 * demás, y al cargarse en círculo alguna todavía no lo está.
 */
export { API_OVERVIEW } from "./overview"
export { MODULE_VALUE } from "./module-value"
export { SCHEMA_OBJECT } from "./schema-object"
export { SCHEMA_ARRAY } from "./schema-array"
export { API_DATASET } from "./dataset"
export { TRANSFORM_DATASET } from "./transform-dataset"
export { TRANSFORM_SCHEMA } from "./transform-schema"

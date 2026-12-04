/**
 * Las páginas de la sección, en un solo sitio para quien las enlaza.
 *
 * Aquí no se construye la sección: eso vive en `constants/docs.ts`. Si este archivo creara el
 * `DocSection`, pedirle una página desde los datos de otra lo obligaría a tener listas todas las
 * demás, y al cargarse en círculo alguna todavía no lo está.
 */
export { SCHEMA } from "./schema"
export { SCHEMA_FIELD } from "./schema-field"
export { DATASET } from "./dataset"
export { DATASET_STORE } from "./dataset-store"
export { SEED } from "./seed"

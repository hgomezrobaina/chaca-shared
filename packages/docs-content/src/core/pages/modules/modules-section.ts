/**
 * Las páginas de la sección, en un solo sitio para quien las enlaza.
 *
 * Aquí no se construye la sección: eso vive en `constants/docs.ts`. Si este archivo creara el
 * `DocSection`, pedirle una página desde los datos de otra lo obligaría a tener listas todas las
 * demás, y al cargarse en círculo alguna todavía no lo está.
 */
export { OVERVIEW } from "./overview"
export { ADDRESS } from "./address"
export { ANIMAL } from "./animal"
export { COLOR } from "./color"
export { DATATYPE } from "./datatype"
export { DATE } from "./date"
export { DISTRIBUTION } from "./distribution"
export { FINANCE } from "./finance"
export { ID } from "./id"
export { IMAGE } from "./image"
export { INTERNET } from "./internet"
export { LOREM } from "./lorem"
export { PERSON } from "./person"
export { PHONE } from "./phone"
export { SCIENCE } from "./science"
export { SYSTEM } from "./system"
export { VEHICLE } from "./vehicle"
export { WORD } from "./word"

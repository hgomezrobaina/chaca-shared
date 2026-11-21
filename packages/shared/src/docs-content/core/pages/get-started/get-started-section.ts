/**
 * Las páginas de la sección, en un solo sitio para quien las enlaza.
 *
 * Aquí no se construye la sección: eso vive en `constants/docs.ts`. Si este archivo creara el
 * `DocSection`, pedirle una página desde los datos de otra lo obligaría a tener listas todas las
 * demás, y al cargarse en círculo alguna todavía no lo está.
 */
export { INTRODUCTION } from "./introduction"
export { USAGE } from "./usage"
export { COMMAND_LINE } from "./command-line"
export { UTILS } from "./utils"
export { BENCHMARKS } from "./benchmarks"

import { Languages } from "../../content-model"

/**
 * La región con que `Intl` da formato a cada idioma. En español sigue la norma de la RAE: un número de cuatro
 * cifras no lleva separador de miles (1234), uno de cinco sí (12.345).
 */
export const NOTIFICATION_LOCALE: Record<Languages, string> = { en: "en-US", es: "es-ES" }

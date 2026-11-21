import { TranslationConfig } from "../../../i18n/languages"

/** Las cifras de la tabla de origen están escritas en español (coma decimal); en inglés solo cambia
 * el separador decimal, nunca la unidad ni la cantidad. */
export function localizeMeasurement(es: string): TranslationConfig {
  return { es, en: es.replace(",", ".") }
}

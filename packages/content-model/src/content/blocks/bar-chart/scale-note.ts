import { TranslationConfig } from "../../../i18n/languages"

/** El mismo aviso en los cuatro `BarChart` de la página: cada grupo se normaliza a su propia barra
 * más larga (Desvío aprobado en design.md), así que no hay una escala compartida entre grupos. */
export const SCALE_NOTE: TranslationConfig = {
  es: "Cada grupo se normaliza a su propia barra más larga: no es una escala compartida entre grupos.",
  en: "Each group is normalized to its own longest bar: it isn't a scale shared across groups.",
}

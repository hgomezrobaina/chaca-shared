import { TranslationConfig } from "../../content-model"
import { NOTIFICATION_LOCALE } from "./notification-locale"

interface Props {
  value: number
}

/** Un número con el separador de miles de cada idioma. */
export class NotificationNumberText {
  execute({ value }: Props): TranslationConfig {
    return {
      en: new Intl.NumberFormat(NOTIFICATION_LOCALE.en).format(value),
      es: new Intl.NumberFormat(NOTIFICATION_LOCALE.es).format(value),
    }
  }
}

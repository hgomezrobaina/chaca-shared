import { TranslationConfig } from "../../content-model"
import { NOTIFICATION_LOCALE } from "./notification-locale"

interface Props {
  date: string
}

/**
 * Día, mes corto y año. Se lee en UTC: el servidor, la web y el backoffice dan el mismo día para la misma fecha,
 * sea cual sea la zona de quien la mira.
 */
export class NotificationDateText {
  execute({ date }: Props): TranslationConfig {
    const options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }
    const value = new Date(date)

    return {
      en: new Intl.DateTimeFormat(NOTIFICATION_LOCALE.en, options).format(value),
      es: new Intl.DateTimeFormat(NOTIFICATION_LOCALE.es, options).format(value),
    }
  }
}

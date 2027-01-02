import { TranslationConfig } from "../../content-model"
import { NOTIFICATION_LOCALE } from "./notification-locale"

interface Props {
  amountCents: number
  currency: string
}

export class NotificationMoneyText {
  execute({ amountCents, currency }: Props): TranslationConfig {
    const options: Intl.NumberFormatOptions = { style: "currency", currency }
    const amount = amountCents / 100

    return {
      en: new Intl.NumberFormat(NOTIFICATION_LOCALE.en, options).format(amount),
      es: new Intl.NumberFormat(NOTIFICATION_LOCALE.es, options).format(amount),
    }
  }
}

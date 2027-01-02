import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { PlanOfferedData } from "../core/notification-data"
import { NotificationDateText } from "../text/notification-date-text"
import { NotificationMoneyText } from "../text/notification-money-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: PlanOfferedData
}

export class PlanOfferedContent extends NotificationContent {
  private readonly data: PlanOfferedData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.Billing
  }

  title(): TranslationConfig {
    const { planName } = this.data

    return {
      en: `You have an offer for the ${planName} plan`,
      es: `Tienes una oferta del plan ${planName}`,
    }
  }

  description(): TranslationConfig {
    const { amountCents, currency, expiresAt } = this.data
    const amount = new NotificationMoneyText().execute({ amountCents, currency })

    if (expiresAt === null) {
      return { en: `Price: ${amount.en}.`, es: `Precio: ${amount.es}.` }
    }

    const until = new NotificationDateText().execute({ date: expiresAt })

    return {
      en: `Price: ${amount.en}. Valid until ${until.en}.`,
      es: `Precio: ${amount.es}. Válida hasta el ${until.es}.`,
    }
  }
}

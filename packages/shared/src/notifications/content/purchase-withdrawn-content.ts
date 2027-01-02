import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { PurchaseWithdrawnData } from "../core/notification-data"
import { NotificationMoneyText } from "../text/notification-money-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: PurchaseWithdrawnData
}

export class PurchaseWithdrawnContent extends NotificationContent {
  private readonly data: PurchaseWithdrawnData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.Billing
  }

  title(): TranslationConfig {
    return { en: "Your purchase was withdrawn", es: "Se retiró tu compra" }
  }

  description(): TranslationConfig {
    const { amountCents, currency, itemName } = this.data
    const amount = new NotificationMoneyText().execute({ amountCents, currency })

    return {
      en: `${itemName} was withdrawn and ${amount.en} was refunded.`,
      es: `Se retiró ${itemName} y se reembolsaron ${amount.es}.`,
    }
  }
}

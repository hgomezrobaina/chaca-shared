import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { PurchaseRefundedData } from "../core/notification-data"
import { NotificationMoneyText } from "../text/notification-money-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: PurchaseRefundedData
}

export class PurchaseRefundedContent extends NotificationContent {
  private readonly data: PurchaseRefundedData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.Billing
  }

  title(): TranslationConfig {
    return { en: "Your purchase was refunded", es: "Se reembolsó tu compra" }
  }

  description(): TranslationConfig {
    const { amountCents, currency, itemName } = this.data
    const amount = new NotificationMoneyText().execute({ amountCents, currency })

    return {
      en: `We refunded ${amount.en} for ${itemName}.`,
      es: `Te reembolsamos ${amount.es} por ${itemName}.`,
    }
  }
}

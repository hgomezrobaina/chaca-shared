import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { PlanGrantedData } from "../core/notification-data"
import { NotificationDateText } from "../text/notification-date-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: PlanGrantedData
}

export class PlanGrantedContent extends NotificationContent {
  private readonly data: PlanGrantedData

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
      en: `You've been granted the ${planName} plan`,
      es: `Se te otorgó el plan ${planName}`,
    }
  }

  description(): TranslationConfig {
    if (this.data.endsAt === null) {
      return { en: "It's active on your account now.", es: "Ya está activo en tu cuenta." }
    }

    const endsAt = new NotificationDateText().execute({ date: this.data.endsAt })

    return { en: `It's active until ${endsAt.en}.`, es: `Está activo hasta el ${endsAt.es}.` }
  }
}

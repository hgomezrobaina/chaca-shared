import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { PlanEndedData } from "../core/notification-data"
import { NotificationContent } from "./notification-content"

interface Props {
  data: PlanEndedData
}

export class PlanEndedContent extends NotificationContent {
  private readonly data: PlanEndedData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.Billing
  }

  title(): TranslationConfig {
    const { planName } = this.data

    return { en: `Your ${planName} plan has ended`, es: `Tu plan ${planName} terminó` }
  }

  description(): TranslationConfig {
    const { defaultPlanName } = this.data

    return {
      en: `Your account is now on the ${defaultPlanName} plan.`,
      es: `Tu cuenta pasó al plan ${defaultPlanName}.`,
    }
  }
}

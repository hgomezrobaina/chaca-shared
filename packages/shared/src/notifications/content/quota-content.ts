import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { QuotaData } from "../core/notification-data"
import { NotificationDateText } from "../text/notification-date-text"
import { NotificationNumberText } from "../text/notification-number-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: QuotaData
}

/** Los dos avisos de cuota cuentan lo mismo; solo cambia el título. */
export abstract class QuotaContent extends NotificationContent {
  protected readonly data: QuotaData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.Usage
  }

  description(): TranslationConfig {
    const { planName } = this.data
    const numbers = new NotificationNumberText()
    const used = numbers.execute({ value: this.data.used })
    const quota = numbers.execute({ value: this.data.quota })
    const resetsAt = new NotificationDateText().execute({ date: this.data.resetsAt })

    return {
      en: `${used.en} of ${quota.en} requests on the ${planName} plan. The counter resets on ${resetsAt.en}.`,
      es: `${used.es} de ${quota.es} peticiones del plan ${planName}. El contador se reinicia el ${resetsAt.es}.`,
    }
  }
}

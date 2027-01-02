import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { ApiKeyExpiringData } from "../core/notification-data"
import { NotificationDateText } from "../text/notification-date-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: ApiKeyExpiringData
}

export class ApiKeyExpiringContent extends NotificationContent {
  private readonly data: ApiKeyExpiringData

  constructor({ data }: Props) {
    super()
    this.data = data
  }

  category(): NotificationCategory {
    return NotificationCategory.ApiKeys
  }

  title(): TranslationConfig {
    const { apiKeyName } = this.data

    return {
      en: `The API key \u201c${apiKeyName}\u201d is about to expire`,
      es: `La API key \u00ab${apiKeyName}\u00bb está por expirar`,
    }
  }

  description(): TranslationConfig {
    const expiresAt = new NotificationDateText().execute({ date: this.data.expiresAt })

    return { en: `It expires on ${expiresAt.en}.`, es: `Expira el ${expiresAt.es}.` }
  }
}

import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"
import { DatasetActivity, DatasetActivityData } from "../core/notification-data"
import { NotificationNumberText } from "../text/notification-number-text"
import { NotificationContent } from "./notification-content"

interface Props {
  data: DatasetActivityData
  activity: DatasetActivity
}

export interface KnownActorText {
  handle: string
  others: TranslationConfig
}

/**
 * Los avisos agrupados de un dataset. La descripción depende de cuántas cuentas hay en el grupo y de si la más
 * reciente conserva su handle; cada hija pone el verbo.
 */
export abstract class DatasetActivityContent extends NotificationContent {
  protected readonly data: DatasetActivityData
  protected readonly activity: DatasetActivity

  constructor({ data, activity }: Props) {
    super()
    this.data = data
    this.activity = activity
  }

  category(): NotificationCategory {
    return NotificationCategory.Community
  }

  description(): TranslationConfig {
    const { actorsCount, latestActorHandle } = this.activity
    const numbers = new NotificationNumberText()

    if (latestActorHandle === null) {
      return actorsCount === 1
        ? this.oneAnonymous()
        : this.manyAnonymous(numbers.execute({ value: actorsCount }))
    }

    if (actorsCount === 1) {
      return this.oneKnown(latestActorHandle)
    }

    return this.manyKnown({
      handle: latestActorHandle,
      others: numbers.execute({ value: actorsCount - 1 }),
    })
  }

  protected abstract oneKnown(handle: string): TranslationConfig
  protected abstract manyKnown(text: KnownActorText): TranslationConfig
  protected abstract oneAnonymous(): TranslationConfig
  protected abstract manyAnonymous(count: TranslationConfig): TranslationConfig
}

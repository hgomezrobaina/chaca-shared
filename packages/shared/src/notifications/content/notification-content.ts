import { TranslationConfig } from "../../content-model"
import { NotificationCategory } from "../constants/notification-category"

/** Cómo se lee un aviso: la web, el toast y el backoffice lo pintan con estos textos, en los dos idiomas a la vez. */
export abstract class NotificationContent {
  abstract category(): NotificationCategory
  abstract title(): TranslationConfig
  abstract description(): TranslationConfig
}

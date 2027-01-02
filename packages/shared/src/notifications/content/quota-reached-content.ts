import { TranslationConfig } from "../../content-model"
import { QuotaContent } from "./quota-content"

export class QuotaReachedContent extends QuotaContent {
  title(): TranslationConfig {
    return { en: "You've reached your API quota", es: "Agotaste tu cuota de API" }
  }
}

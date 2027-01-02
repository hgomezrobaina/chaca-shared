import { TranslationConfig } from "../../content-model"
import { QuotaContent } from "./quota-content"

export class QuotaWarningContent extends QuotaContent {
  title(): TranslationConfig {
    return { en: "You've used 80% of your API quota", es: "Usaste el 80\u00a0% de tu cuota de API" }
  }
}

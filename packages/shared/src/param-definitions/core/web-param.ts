import { InlineNode, TranslationConfig } from "@chacajs/content-model"

export interface WebParam {
  title: TranslationConfig<string>
  description: InlineNode[]
}

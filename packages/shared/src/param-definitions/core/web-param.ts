import { InlineNode, TranslationConfig } from "../../content-model"

export interface WebParam {
  title: TranslationConfig<string>
  description: InlineNode[]
}

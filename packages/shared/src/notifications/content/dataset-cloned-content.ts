import { TranslationConfig } from "../../content-model"
import { DatasetActivityContent, KnownActorText } from "./dataset-activity-content"

export class DatasetClonedContent extends DatasetActivityContent {
  title(): TranslationConfig {
    const { datasetName } = this.data

    return { en: `${datasetName} was cloned`, es: `Clonaron ${datasetName}` }
  }

  protected oneKnown(handle: string): TranslationConfig {
    return { en: `${handle} cloned it.`, es: `${handle} lo clonó.` }
  }

  protected manyKnown({ handle, others }: KnownActorText): TranslationConfig {
    return {
      en: `${handle} and ${others.en} more cloned it.`,
      es: `${handle} y ${others.es} más lo clonaron.`,
    }
  }

  protected oneAnonymous(): TranslationConfig {
    return { en: "1 person cloned it.", es: "1 persona lo clonó." }
  }

  protected manyAnonymous(count: TranslationConfig): TranslationConfig {
    return { en: `${count.en} people cloned it.`, es: `${count.es} personas lo clonaron.` }
  }
}

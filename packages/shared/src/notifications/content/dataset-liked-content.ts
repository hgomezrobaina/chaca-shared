import { TranslationConfig } from "../../content-model"
import { DatasetActivityContent, KnownActorText } from "./dataset-activity-content"

export class DatasetLikedContent extends DatasetActivityContent {
  title(): TranslationConfig {
    const { datasetName } = this.data

    if (this.activity.actorsCount === 1) {
      return { en: `New like on ${datasetName}`, es: `Nuevo me gusta en ${datasetName}` }
    }

    return { en: `New likes on ${datasetName}`, es: `Nuevos me gusta en ${datasetName}` }
  }

  protected oneKnown(handle: string): TranslationConfig {
    return { en: `${handle} liked it.`, es: `A ${handle} le gusta.` }
  }

  protected manyKnown({ handle, others }: KnownActorText): TranslationConfig {
    return {
      en: `${handle} and ${others.en} more liked it.`,
      es: `A ${handle} y ${others.es} más les gusta.`,
    }
  }

  protected oneAnonymous(): TranslationConfig {
    return { en: "1 person liked it.", es: "A 1 persona le gusta." }
  }

  protected manyAnonymous(count: TranslationConfig): TranslationConfig {
    return { en: `${count.en} people liked it.`, es: `A ${count.es} personas les gusta.` }
  }
}

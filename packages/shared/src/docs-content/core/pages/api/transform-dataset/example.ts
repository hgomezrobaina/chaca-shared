import { DEFAULT_API_DATASET } from "../domain/default-api-dataset"
import { ApiUrlBuilder } from "../../../../helpers/api-url-builder"
import { FetchCodeBuilder } from "../../../../helpers/fetch-code-builder"
import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const props = {
  url: "dataset/transform",
  body: {
    generation: { schemas: DEFAULT_API_DATASET, seed: 42 },
    filename: "Dataset",
    format: "json",
  },
}

export function buildExample(urls: ApiUrlBuilder): CodeTabs {
  const curl = FetchCodeBuilder.curl({ urls, ...props })
  const axios = FetchCodeBuilder.axios({ urls, ...props })

  return new CodeTabs([
    new CodeTab({ code: curl, language: CodeLanguage.Bash, title: { en: "curl", es: "curl" } }),
    new CodeTab({
      code: axios,
      language: CodeLanguage.Typescript,
      title: { en: "axios", es: "axios" },
    }),
  ])
}

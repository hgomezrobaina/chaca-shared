import { DEFAULT_API_SCHEMA } from "../domain/default-api-schema"
import { ApiUrlBuilder } from "../../../../helpers/api-url-builder"
import { FetchCodeBuilder } from "../../../../helpers/fetch-code-builder"
import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const props = {
  url: "schema/transform/10",
  body: {
    generation: { schema: DEFAULT_API_SCHEMA, seed: 42 },
    filename: "Movie",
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

import { DEFAULT_API_SCHEMA } from "../domain/default-api-schema"
import { ApiUrlBuilder } from "../../../../helpers/api-url-builder"
import { FetchCodeBuilder } from "../../../../helpers/fetch-code-builder"
import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const props = {
  url: "schema/10",
  body: { schema: DEFAULT_API_SCHEMA, seed: 42 },
}

export function buildExample(urls: ApiUrlBuilder): CodeTabs {
  const axios = FetchCodeBuilder.axios({ urls, ...props })
  const curl = FetchCodeBuilder.curl({ urls, ...props })

  return new CodeTabs([
    new CodeTab({ code: curl, language: CodeLanguage.Bash, title: { en: "curl", es: "curl" } }),
    new CodeTab({
      code: axios,
      language: CodeLanguage.Typescript,
      title: { en: "axios", es: "axios" },
    }),
  ])
}

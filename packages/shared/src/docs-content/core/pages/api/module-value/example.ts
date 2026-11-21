import { ApiUrlBuilder } from "../../../../helpers/api-url-builder"
import { FetchCodeBuilder } from "../../../../helpers/fetch-code-builder"
import { CodeLanguage, CodeTab, CodeTabs } from "../../../../../content-model"

const props = {
  url: "module/internet/email",
  body: { firstName: "Juan" },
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

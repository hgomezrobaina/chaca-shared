import { ApiUrlBuilder } from "./api-url-builder"

interface Props {
  urls: ApiUrlBuilder
  url: string
  body: Record<string, unknown>
}

export class FetchCodeBuilder {
  static curl({ urls, url, body }: Props): string {
    return `
curl -X POST "${urls.build(url)}" -H "Content-Type: application/json" -d '${JSON.stringify(body)}'
`
  }

  static axios({ urls, url, body }: Props): string {
    return `
axios.post(
    "${urls.build(url)}", 
    ${JSON.stringify(body)}
)
    .then(response => response.data)
    .catch(error => console.log(error))
`
  }
}

import { DocBlock, Heading } from "../../../content-model"
import { HttpMethod } from "../../constants/http-method"

interface ApiEndpointProps {
  method: HttpMethod
  url: string
}

export class ApiEndpoint extends DocBlock {
  readonly method: HttpMethod
  readonly url: string

  constructor({ method, url }: ApiEndpointProps) {
    super()
    this.method = method
    this.url = url
  }

  headings(): Heading[] {
    return []
  }
}

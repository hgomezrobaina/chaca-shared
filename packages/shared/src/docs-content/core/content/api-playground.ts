import { DocBlock, Heading } from "@chacajs/content-model"
import { HttpMethod } from "../../constants/http-method"
import { RequestParam } from "./request-param"
import { TryResult } from "./try-result"

interface ApiPlaygroundProps {
  method: HttpMethod
  url: string
  result: TryResult
  body?: string
  params?: RequestParam[]
  initialFetch?: boolean
  bodyEnabled?: boolean
}

export class ApiPlayground extends DocBlock {
  readonly method: HttpMethod
  readonly url: string
  readonly result: TryResult
  readonly body: string | undefined
  readonly params: RequestParam[]
  readonly initialFetch: boolean
  readonly bodyEnabled: boolean

  constructor({
    method,
    url,
    result,
    body,
    params = [],
    initialFetch = false,
    bodyEnabled = true,
  }: ApiPlaygroundProps) {
    super()
    this.method = method
    this.url = url
    this.result = result
    this.body = body
    this.params = params
    this.initialFetch = initialFetch
    this.bodyEnabled = bodyEnabled
  }

  headings(): Heading[] {
    return []
  }
}

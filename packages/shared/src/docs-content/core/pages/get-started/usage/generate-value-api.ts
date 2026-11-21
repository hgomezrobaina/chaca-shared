import { HttpMethod } from "../../../../constants/http-method"
import { ApiPlayground } from "../../../content/api-playground"
import { TryResult } from "../../../content/try-result"

export const GENERATE_VALUE_API_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: "api/v1/module/id/uuid",
  result: TryResult.Json,
  body: "{}",
  initialFetch: true,
  bodyEnabled: false,
})

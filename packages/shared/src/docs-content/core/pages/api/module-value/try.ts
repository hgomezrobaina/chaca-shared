import { TryResult } from "../../../content/try-result"
import { HttpMethod } from "../../../../constants/http-method"
import { PLAYGROUND_ROUTES } from "../domain/playground-routes"
import { ApiPlayground } from "../../../content/api-playground"

export const TRY_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: PLAYGROUND_ROUTES.MODULE,
  result: TryResult.Json,
  body: "{}",
  params: [
    { param: "section", value: "internet" },
    { param: "module", value: "email" },
  ],
  initialFetch: true,
})

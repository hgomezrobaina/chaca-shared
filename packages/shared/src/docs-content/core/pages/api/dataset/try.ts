import { TryResult } from "../../../content/try-result"
import { HttpMethod } from "../../../../constants/http-method"
import { USER_PRODUCT_DATASET } from "../domain/dataset-schema"
import { PLAYGROUND_ROUTES } from "../domain/playground-routes"
import { ApiPlayground } from "../../../content/api-playground"

const body = JSON.stringify({ schemas: USER_PRODUCT_DATASET }, undefined, 3)

export const TRY_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: PLAYGROUND_ROUTES.DATASET,
  result: TryResult.Json,
  body: body,
  initialFetch: true,
})

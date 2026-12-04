import { TryResult } from "../../../content/try-result"
import { HttpMethod } from "../../../../constants/http-method"
import { USER_PRODUCT_DATASET } from "../domain/dataset-schema"
import { PLAYGROUND_ROUTES } from "../domain/playground-routes"
import { ApiPlayground } from "../../../content/api-playground"

const body = JSON.stringify(
  {
    generation: { schemas: USER_PRODUCT_DATASET },
    filename: "Dataset",
    format: "json",
  },
  undefined,
  3,
)

export const TRY_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: PLAYGROUND_ROUTES.DATASET_TRANSFORM,
  result: TryResult.Json,
  body: body,
  initialFetch: true,
})

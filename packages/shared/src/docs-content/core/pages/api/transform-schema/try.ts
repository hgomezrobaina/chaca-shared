import { TryResult } from "../../../content/try-result"
import { HttpMethod } from "../../../../constants/http-method"
import { MOVIE_SCHEMA } from "../domain/movie-schema"
import { PLAYGROUND_ROUTES } from "../domain/playground-routes"
import { ApiPlayground } from "../../../content/api-playground"

const body = JSON.stringify(
  { generation: { schema: MOVIE_SCHEMA }, filename: "Schema", format: "json" },
  undefined,
  3,
)

export const TRY_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: PLAYGROUND_ROUTES.SCHEMA_TRANSFORM,
  result: TryResult.Json,
  body: body,
  params: [{ param: "count", value: "10" }],
  initialFetch: true,
})

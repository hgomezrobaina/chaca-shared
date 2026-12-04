import { TryResult } from "../../../content/try-result"
import { HttpMethod } from "../../../../constants/http-method"
import { MOVIE_SCHEMA } from "../domain/movie-schema"
import { PLAYGROUND_ROUTES } from "../domain/playground-routes"
import { ApiPlayground } from "../../../content/api-playground"

const body = JSON.stringify({ schema: MOVIE_SCHEMA }, undefined, 3)

export const TRY_BLOCK = new ApiPlayground({
  method: HttpMethod.Post,
  url: PLAYGROUND_ROUTES.SCHEMA,
  result: TryResult.Json,
  body: body,
  params: [{ param: "count", value: "10" }],
})

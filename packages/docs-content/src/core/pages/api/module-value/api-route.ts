import { HttpMethod } from "../../../../constants/http-method"
import { ApiEndpoint } from "../../../content/api-endpoint"

export const API_ROUTE_BLOCK = new ApiEndpoint({
  method: HttpMethod.Post,
  url: "module/{section}/{module}",
})

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class HttpStatusCode extends Module {
  constructor() {
    super({
      name: "HTTP Status Code",
      id: "http_status_code",
      method: "httpStatusCode",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.httpStatusCode()
  }
}

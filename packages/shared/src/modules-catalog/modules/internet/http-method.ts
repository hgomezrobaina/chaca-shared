import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class HttpMethod extends Module {
  constructor() {
    super({
      name: "Http Method",
      id: "http_method",
      method: "httpMethod",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.httpMethod()
  }
}

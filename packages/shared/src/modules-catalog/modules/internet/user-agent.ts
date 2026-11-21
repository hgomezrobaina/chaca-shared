import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class UserAgent extends Module {
  constructor() {
    super({
      name: "User Agent",
      id: "user_agent",
      method: "userAgent",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.userAgent()
  }
}

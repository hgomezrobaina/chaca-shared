import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class EmailProvider extends Module {
  constructor() {
    super({
      name: "Email Provider",
      id: "email_provider",
      method: "emailProvider",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.emailProvider()
  }
}

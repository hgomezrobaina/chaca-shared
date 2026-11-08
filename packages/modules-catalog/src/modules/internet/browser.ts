import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Browser extends Module {
  constructor() {
    super({
      name: "Browser",
      id: "browser",
      method: "browser",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.browser()
  }
}

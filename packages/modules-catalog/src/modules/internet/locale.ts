import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Locale extends Module {
  constructor() {
    super({
      name: "Locale",
      id: "locale",
      method: "locale",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.locale()
  }
}

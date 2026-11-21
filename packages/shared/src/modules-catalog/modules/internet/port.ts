import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Port extends Module {
  constructor() {
    super({
      name: "Http Port",
      id: "port",
      method: "port",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.port()
  }
}

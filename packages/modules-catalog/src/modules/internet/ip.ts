import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Ip extends Module {
  constructor() {
    super({
      name: "Ip",
      id: "ip",
      method: "ip",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.ip()
  }
}

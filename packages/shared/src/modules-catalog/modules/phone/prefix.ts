import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Prefix extends Module {
  constructor() {
    super({
      name: "Prefix",
      id: "prefix",
      method: "prefix",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.phone.prefix()
  }
}

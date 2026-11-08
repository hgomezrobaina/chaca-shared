import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cuid extends Module {
  constructor() {
    super({
      name: "Cuid",
      id: "cuid",
      method: "cuid",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.cuid()
  }
}

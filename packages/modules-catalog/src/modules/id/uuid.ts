import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Uuid extends Module {
  constructor() {
    super({
      name: "Uuid",
      id: "uuid",
      method: "uuid",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.uuid()
  }
}

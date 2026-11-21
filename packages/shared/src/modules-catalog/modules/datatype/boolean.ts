import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Boolean extends Module {
  constructor() {
    super({
      name: "Boolean",
      id: "boolean",
      method: "boolean",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.boolean()
  }
}

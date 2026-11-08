import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Travel extends Module {
  constructor() {
    super({
      name: "Travel",
      id: "travel",
      method: "travel",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.travel()
  }
}

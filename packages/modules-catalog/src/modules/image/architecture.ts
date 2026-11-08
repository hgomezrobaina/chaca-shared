import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Architecture extends Module {
  constructor() {
    super({
      name: "Architecture",
      id: "architecture",
      method: "architecture",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.architecture()
  }
}

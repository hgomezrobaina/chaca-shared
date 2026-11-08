import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class People extends Module {
  constructor() {
    super({
      name: "People",
      id: "people",
      method: "people",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.people()
  }
}

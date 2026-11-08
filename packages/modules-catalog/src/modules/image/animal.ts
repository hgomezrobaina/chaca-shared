import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Animal extends Module {
  constructor() {
    super({
      name: "Animal",
      id: "animal",
      method: "animal",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.animal()
  }
}

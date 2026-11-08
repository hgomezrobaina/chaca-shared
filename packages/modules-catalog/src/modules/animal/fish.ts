import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Fish extends Module {
  constructor() {
    super({
      name: "Fish",
      id: "fish",
      method: "fish",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.fish()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Dog extends Module {
  constructor() {
    super({
      name: "Dog",
      id: "dog",
      method: "dog",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.dog()
  }
}

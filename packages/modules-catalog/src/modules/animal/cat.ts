import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cat extends Module {
  constructor() {
    super({
      name: "Cat",
      id: "cat",
      method: "cat",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.cat()
  }
}

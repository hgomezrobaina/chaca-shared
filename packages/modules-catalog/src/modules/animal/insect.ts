import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Insect extends Module {
  constructor() {
    super({
      name: "Insect",
      id: "insect",
      method: "insect",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.insect()
  }
}

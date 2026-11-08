import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Human extends Module {
  constructor() {
    super({
      name: "Human",
      id: "human",
      method: "human",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.human()
  }
}

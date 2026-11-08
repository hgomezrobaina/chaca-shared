import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Word extends Module {
  constructor() {
    super({
      name: "Word",
      id: "word",
      method: "word",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.lorem.word()
  }
}

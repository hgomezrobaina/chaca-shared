import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class History extends Module {
  constructor() {
    super({
      name: "History",
      id: "history",
      method: "history",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.history()
  }
}

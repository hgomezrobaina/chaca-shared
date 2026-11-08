import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Language extends Module {
  constructor() {
    super({
      name: "Language",
      id: "language",
      method: "language",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.language()
  }
}

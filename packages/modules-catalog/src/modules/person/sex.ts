import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Sex extends Module {
  constructor() {
    super({
      name: "Sex",
      id: "sex",
      method: "sex",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.sex()
  }
}

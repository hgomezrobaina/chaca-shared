import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Gender extends Module {
  constructor() {
    super({
      name: "Gender",
      id: "gender",
      method: "gender",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.gender()
  }
}

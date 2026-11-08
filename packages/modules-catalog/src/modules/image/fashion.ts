import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Fashion extends Module {
  constructor() {
    super({
      name: "Fashion",
      id: "fashion",
      method: "fashion",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.fashion()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Spiritual extends Module {
  constructor() {
    super({
      name: "Apiritual",
      id: "spiritual",
      method: "spirituality",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.spiritual()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Spiritual extends Module {
  constructor() {
    super({
      name: "Spiritual",
      id: "spiritual",
      method: "spiritual",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.spiritual()
  }
}

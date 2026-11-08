import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Sport extends Module {
  constructor() {
    super({
      name: "Sport",
      id: "sport",
      method: "sport",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.sport()
  }
}

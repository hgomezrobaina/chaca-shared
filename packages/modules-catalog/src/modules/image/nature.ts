import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Nature extends Module {
  constructor() {
    super({
      name: "Nature",
      id: "nature",
      method: "nature",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.nature()
  }
}

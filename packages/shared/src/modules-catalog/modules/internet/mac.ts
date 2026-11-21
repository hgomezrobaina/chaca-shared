import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Mac extends Module {
  constructor() {
    super({
      name: "Mac Address",
      id: "mac",
      method: "mac",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.mac()
  }
}

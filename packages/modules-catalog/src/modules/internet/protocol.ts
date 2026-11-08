import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Protocol extends Module {
  constructor() {
    super({
      name: "Web Protocol",
      id: "protocol",
      method: "protocol",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.protocol()
  }
}

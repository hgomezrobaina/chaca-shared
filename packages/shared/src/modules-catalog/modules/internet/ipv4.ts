import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Ipv4 extends Module {
  constructor() {
    super({
      name: "Ipv4",
      id: "ipv4",
      method: "ipv4",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.ipv4()
  }
}

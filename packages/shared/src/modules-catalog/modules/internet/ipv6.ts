import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Ipv6 extends Module {
  constructor() {
    super({
      name: "Ipv6",
      id: "ipv6",
      method: "ipv6",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.ipv6()
  }
}

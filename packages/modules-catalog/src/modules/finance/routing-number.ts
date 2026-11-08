import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class RoutingNumber extends Module {
  constructor() {
    super({
      name: "Routing Number",
      id: "routing_number",
      method: "routingNumber",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.routingNumber()
  }
}

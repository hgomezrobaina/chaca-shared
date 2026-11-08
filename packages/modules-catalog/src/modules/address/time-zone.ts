import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class TimeZone extends Module {
  constructor() {
    super({
      name: "Time Zone",
      id: "time_zone",
      method: "timeZone",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.timeZone()
  }
}

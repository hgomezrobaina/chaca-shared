import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Weekday extends Module {
  constructor() {
    super({
      name: "Weekday",
      id: "weekday",
      method: "weekDay",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.weekDay()
  }
}

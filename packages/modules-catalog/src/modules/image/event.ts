import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Event extends Module {
  constructor() {
    super({
      name: "Event",
      id: "event",
      method: "event",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.event()
  }
}

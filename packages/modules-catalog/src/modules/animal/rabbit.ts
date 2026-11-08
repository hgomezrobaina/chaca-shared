import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Rabbit extends Module {
  constructor() {
    super({
      name: "Rabbit",
      id: "rabbit",
      method: "rabbit",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.rabbit()
  }
}

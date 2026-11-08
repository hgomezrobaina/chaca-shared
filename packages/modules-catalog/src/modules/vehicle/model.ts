import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Model extends Module {
  constructor() {
    super({
      name: "Model",
      id: "model",
      method: "model",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.vehicle.model()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Cetacean extends Module {
  constructor() {
    super({
      name: "Cetacean",
      id: "cetacean",
      method: "cetacean",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.cetacean()
  }
}

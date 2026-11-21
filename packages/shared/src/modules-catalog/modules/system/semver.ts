import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Semver extends Module {
  constructor() {
    super({
      name: "Semver",
      id: "semver",
      method: "semver",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.semver()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Ulid extends Module {
  constructor() {
    super({
      name: "Ulid",
      id: "ulid",
      method: "ulid",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.ulid()
  }
}

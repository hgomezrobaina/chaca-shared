import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Nanoid extends Module {
  constructor() {
    super({
      name: "Nanoid",
      id: "nanoid",
      method: "nanoid",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.nanoid()
  }
}

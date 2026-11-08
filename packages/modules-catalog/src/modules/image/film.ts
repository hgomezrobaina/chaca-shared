import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Film extends Module {
  constructor() {
    super({
      name: "Film",
      id: "film",
      method: "film",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.film()
  }
}

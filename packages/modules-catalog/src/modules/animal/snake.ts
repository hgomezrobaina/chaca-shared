import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Snake extends Module {
  constructor() {
    super({
      name: "Snake",
      id: "snake",
      method: "snake",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.animal.snake()
  }
}

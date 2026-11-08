import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class ThreeD extends Module {
  constructor() {
    super({
      name: "3D",
      id: "3d",
      method: "threeDimension",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.threeDimension()
  }
}

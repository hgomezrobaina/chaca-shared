import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Wallpaper extends Module {
  constructor() {
    super({
      name: "Wallpaper",
      id: "wallpaper",
      method: "wallpaper",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.wallpaper()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class AnimatedAvatar extends Module {
  constructor() {
    super({
      name: "Animated Avatar",
      id: "animated_avatar",
      method: "animatedAvatar",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.image.animatedAvatar()
  }
}

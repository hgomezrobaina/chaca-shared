import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CssSupportedSpace extends Module {
  constructor() {
    super({
      name: "Css Supported Space",
      id: "css_supported_space",
      method: "cssSupportedSpace",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.cssSupportedSpace()
  }
}

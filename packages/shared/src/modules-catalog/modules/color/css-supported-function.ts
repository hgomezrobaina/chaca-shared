import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CssSupportedFunction extends Module {
  constructor() {
    super({
      name: "CSS Supported Function",
      id: "css_supported_function",
      method: "cssSupportedFunction",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.cssSupportedFunction()
  }
}

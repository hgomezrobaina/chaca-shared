import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class MimeType extends Module {
  constructor() {
    super({
      name: "Mime Type",
      id: "mime_type",
      method: "mimeType",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.mimeType()
  }
}

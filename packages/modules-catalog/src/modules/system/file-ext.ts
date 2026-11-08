import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class FileExt extends Module {
  constructor() {
    super({
      name: "File Extension",
      id: "file_ext",
      method: "fileExt",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.fileExt()
  }
}

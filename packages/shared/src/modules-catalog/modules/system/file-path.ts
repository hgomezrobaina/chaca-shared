import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class FilePath extends Module {
  constructor() {
    super({
      name: "File Path",
      id: "file_path",
      method: "filePath",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.filePath()
  }
}

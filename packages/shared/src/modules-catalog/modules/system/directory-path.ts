import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class DirectoryPath extends Module {
  constructor() {
    super({
      name: "Directory Path",
      id: "directory_path",
      method: "directoryPath",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.system.directoryPath()
  }
}

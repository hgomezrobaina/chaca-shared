import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class JobLevel extends Module {
  constructor() {
    super({
      name: "Job Level",
      id: "job_level",
      method: "jobLevel",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.jobLevel()
  }
}

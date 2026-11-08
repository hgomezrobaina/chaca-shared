import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class JobArea extends Module {
  constructor() {
    super({
      name: "Job Area",
      id: "job_area",
      method: "jobArea",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.jobArea()
  }
}

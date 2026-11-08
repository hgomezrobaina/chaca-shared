import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class DomainSuffix extends Module {
  constructor() {
    super({
      name: "Domain Suffix",
      id: "domain_suffix",
      method: "domainSuffix",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.domainSuffix()
  }
}

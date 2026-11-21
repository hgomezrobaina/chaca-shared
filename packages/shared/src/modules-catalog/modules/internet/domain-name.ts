import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class DomainName extends Module {
  constructor() {
    super({
      name: "Domain Name",
      id: "domain_name",
      method: "domainName",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.domainName()
  }
}

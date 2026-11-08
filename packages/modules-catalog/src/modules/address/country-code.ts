import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class CountryCode extends Module {
  constructor() {
    super({
      name: "Country Code",
      id: "country_code",
      method: "countryCode",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.countryCode()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class SpecialCharacter extends Module {
  constructor() {
    super({
      name: "Special Character",
      id: "special_character",
      method: "specialCharacter",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.specialCharacter()
  }
}

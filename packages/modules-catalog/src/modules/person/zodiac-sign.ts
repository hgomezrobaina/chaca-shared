import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class ZodiacSign extends Module {
  constructor() {
    super({
      name: "Zodiac Sign",
      id: "zodiac_sign",
      method: "zodiacSign",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.zodiacSign()
  }
}

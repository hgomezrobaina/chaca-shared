import { CallDuration } from "./call-duration"
import { Number } from "./number"
import { Prefix } from "./prefix"
import { ModuleSection } from "../../module-section"

export class PhoneSection extends ModuleSection {
  constructor() {
    super({
      name: "Phone",
      id: "phone",
      method: "phone",
      constants: ["phonePrefixs"],
      options: [new CallDuration(), new Number(), new Prefix()],
    })
  }
}

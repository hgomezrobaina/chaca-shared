import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class OauthProvider extends Module {
  constructor() {
    super({
      name: "OAuth Provider",
      id: "oauth_provider",
      method: "oauthProvider",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.oauthProvider()
  }
}

import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class EthereumAddress extends Module {
  constructor() {
    super({
      name: "Ethereum Address",
      id: "ethereum_address",
      method: "ethereumAddress",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.ethereumAddress()
  }
}

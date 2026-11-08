import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class BitcoinAddress extends Module {
  constructor() {
    super({
      name: "Bitcoin Address",
      id: "bitcoin_address",
      method: "bitcoinAddress",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.bitcoinAddress()
  }
}

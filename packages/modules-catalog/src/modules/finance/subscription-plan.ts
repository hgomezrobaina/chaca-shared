import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class SubscriptionPlan extends Module {
  constructor() {
    super({
      name: "Subscription Plan",
      id: "subscription_plan",
      method: "subscriptionPlan",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.subscriptionPlan()
  }
}

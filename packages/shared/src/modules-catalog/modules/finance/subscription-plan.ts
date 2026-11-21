import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class SubscriptionPlan extends Module {
  constructor() {
    super({
      name: "Subscription Plan",
      id: "subscription_plan",
      method: "subscriptionPlan",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the subscription plan in",
            es: "Idioma en el que generar el plan de suscripción",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.finance.subscriptionPlan({
      language: args.select("language") as Language | undefined,
    })
  }
}

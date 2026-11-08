import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class TimeAgo extends Module {
  constructor() {
    super({
      name: "Time Ago",
      id: "time_ago",
      method: "timeAgo",
      args: [
        new ModuleArgument({
          name: "unit",
          label: { en: "unit", es: "unidad" },
          description: { en: "Time unit", es: "Unidad de tiempo" },
          config: {
            type: ArgumentType.Select,
            values: ["years", "seconds", "minutes", "days", "hours", "months"],
          },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.timeAgo({
      unit: args.select("unit") as
        "years" | "seconds" | "minutes" | "days" | "hours" | "months" | undefined,
    })
  }
}

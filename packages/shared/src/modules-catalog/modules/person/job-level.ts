import { Language, modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class JobLevel extends Module {
  constructor() {
    super({
      name: "Job Level",
      id: "job_level",
      method: "jobLevel",
      args: [
        new ModuleArgument({
          name: "language",
          label: { en: "language", es: "idioma" },
          description: {
            en: "Language to generate the job level in",
            es: "Idioma en el que generar el nivel de puesto",
          },
          config: { type: ArgumentType.Select, values: ["en", "es"], default: "'en'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.person.jobLevel({ language: args.select("language") as Language | undefined })
  }
}

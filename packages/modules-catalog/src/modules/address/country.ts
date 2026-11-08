import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Country extends Module {
  constructor() {
    super({
      name: "Country",
      id: "country",
      method: "country",
      args: [
        new ModuleArgument({
          name: "continent",
          label: { en: "continent", es: "continente" },
          description: { en: "Continent of the country", es: "Continente del país" },
          config: {
            type: ArgumentType.Select,
            values: [
              "Asia",
              "Africa",
              "Oceania",
              "Europe",
              "South America",
              "North America",
              "Antarctica",
            ],
          },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.address.country({
      continent: args.select("continent") as
        | "Asia"
        | "Africa"
        | "Oceania"
        | "Europe"
        | "South America"
        | "North America"
        | "Antarctica"
        | undefined,
    })
  }
}

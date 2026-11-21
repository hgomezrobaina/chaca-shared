import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Birthdate extends Module {
  constructor() {
    super({
      name: "Birthdate",
      id: "birthdate",
      method: "birthdate",
      args: [
        new ModuleArgument({
          name: "min",
          label: { en: "min date", es: "fecha mínima" },
          description: {
            en: "Lower bound for the age range or years of the date to generate",
            es: "Límite inferior para el rango de edad o años de la fecha a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "max",
          label: { en: "max date", es: "fecha máxima" },
          description: {
            en: "Upper bound for the age range or years of the date to generate",
            es: "Límite superior para el rango de edad o años de la fecha a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "refDate",
          label: { en: "ref date", es: "fecha de referencia" },
          description: {
            en: "Date used as the reference point for the defined range",
            es: "Fecha que se usa como punto de referencia para el rango definido",
          },
          config: { type: ArgumentType.Date, default: "new Date()" },
        }),
        new ModuleArgument({
          name: "mode",
          label: { en: "mode", es: "modo" },
          description: {
            en: "Whether the bounds are considered as the person's age or as years",
            es: "Los límites serán considerados como edad de la persona o años",
          },
          config: { type: ArgumentType.Select, values: ["year", "age"], default: "'age'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.date.birthdate({
      min: args.number("min"),
      max: args.number("max"),
      refDate: args.date("refDate"),
      mode: args.select("mode") as "year" | "age" | undefined,
    })
  }
}

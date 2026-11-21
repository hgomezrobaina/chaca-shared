import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Hexadecimal extends Module {
  constructor() {
    super({
      name: "Hexadecimal",
      id: "hexadecimal",
      method: "hexadecimal",
      args: [
        new ModuleArgument({
          name: "length",
          label: { en: "length", es: "longitud" },
          description: {
            en: "Length of the text string to generate",
            es: "Longitud de la cadena de texto a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "case",
          label: { en: "case", es: "caja" },
          description: {
            en: "Letter case within the text string",
            es: "Tamaño de los caracteres dentro de la cadena de texto",
          },
          config: {
            type: ArgumentType.Select,
            values: ["lower", "upper", "mixed"],
            default: "'mixed'",
          },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.hexadecimal({
      length: args.number("length"),
      case: args.select("case") as "lower" | "upper" | "mixed" | undefined,
    })
  }
}

import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Alphanumeric extends Module {
  constructor() {
    super({
      name: "Alphanumeric",
      id: "alphanumeric",
      method: "alphaNumeric",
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
        new ModuleArgument({
          name: "banned",
          label: { en: "banned", es: "prohibidos" },
          description: {
            en: "Characters or numbers that cannot be chosen to generate the value",
            es: "Caracteres o números que no pueden ser escogidos para generar el valor",
          },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "prefix",
          label: { en: "prefix", es: "prefijo" },
          description: {
            en: "String that appears at the beginning of the generated value",
            es: "Cadena de texto que aparece al principio del valor generado",
          },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.alphaNumeric({
      length: args.number("length"),
      case: args.select("case") as "lower" | "upper" | "mixed" | undefined,
      banned: args.text("banned"),
      prefix: args.text("prefix"),
    })
  }
}

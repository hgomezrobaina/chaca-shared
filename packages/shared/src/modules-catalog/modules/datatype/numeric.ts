import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Numeric extends Module {
  constructor() {
    super({
      name: "Numeric",
      id: "numeric",
      method: "numeric",
      args: [
        new ModuleArgument({
          name: "prefix",
          label: { en: "prefix", es: "prefijo" },
          description: {
            en: "String that appears at the beginning of the generated value",
            es: "Cadena de texto que aparece al principio del valor generado",
          },
          config: { type: ArgumentType.Text },
        }),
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
          name: "banned",
          label: { en: "banned", es: "prohibidos" },
          description: {
            en: "Characters or numbers that cannot be chosen to generate the value",
            es: "Caracteres o números que no pueden ser escogidos para generar el valor",
          },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "allowLeadingZeros",
          label: { en: "allow leading zeros", es: "permitir ceros iniciales" },
          description: {
            en: "The text string can have one or more zeros at its start",
            es: "La cadena de texto puede tener 1 o más ceros en su inicio",
          },
          config: { type: ArgumentType.Boolean },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.numeric({
      prefix: args.text("prefix"),
      length: args.number("length"),
      banned: args.text("banned")?.split(""),
      allowLeadingZeros: args.bool("allowLeadingZeros"),
    })
  }
}

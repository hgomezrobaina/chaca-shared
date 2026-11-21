import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class BinaryCode extends Module {
  constructor() {
    super({
      name: "Binary Code",
      id: "binary_code",
      method: "binaryCode",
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
    return modules.datatype.binaryCode({
      length: args.number("length"),
      prefix: args.text("prefix"),
    })
  }
}

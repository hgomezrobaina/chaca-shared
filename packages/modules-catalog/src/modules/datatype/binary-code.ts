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
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.datatype.binaryCode({ length: args.number("length") })
  }
}

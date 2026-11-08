import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Password extends Module {
  constructor() {
    super({
      name: "Password",
      id: "password",
      method: "password",
      args: [
        new ModuleArgument({
          name: "length",
          label: { en: "length", es: "longitud" },
          description: {
            en: "Length of the password to generate",
            es: "Longitud de la contraseña a generar",
          },
          config: { type: ArgumentType.Number },
        }),
        new ModuleArgument({
          name: "memorable",
          label: { en: "memorable", es: "memorizable" },
          description: {
            en: "The password must follow a memorable pattern",
            es: "La contraseña debe tener un patrón memorizable",
          },
          config: { type: ArgumentType.Boolean },
        }),
        new ModuleArgument({
          name: "prefix",
          label: { en: "prefix", es: "prefijo" },
          description: {
            en: "String that will appear at the start of the password",
            es: "Cadena de texto que aparecerá al inicio de la contraseña",
          },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.password({
      length: args.number("length"),
      memorable: args.bool("memorable"),
      prefix: args.text("prefix"),
    })
  }
}

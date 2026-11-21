import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Email extends Module {
  constructor() {
    super({
      name: "Email",
      id: "email",
      method: "email",
      args: [
        new ModuleArgument({
          name: "firstName",
          label: { en: "first name", es: "nombre" },
          description: {
            en: "First name of the user who owns the email",
            es: "Primer nombre del usuario dueño del correo",
          },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "lastName",
          label: { en: "last name", es: "apellidos" },
          description: {
            en: "Last name of the user who owns the email",
            es: "Apellidos del usuario dueño del correo",
          },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "provider",
          label: { en: "provider", es: "proveedor" },
          description: { en: "Email provider", es: "Proveedor del email" },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.email({
      firstName: args.text("firstName"),
      lastName: args.text("lastName"),
      provider: args.text("provider"),
    })
  }
}

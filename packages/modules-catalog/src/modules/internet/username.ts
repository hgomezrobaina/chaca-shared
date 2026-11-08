import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Username extends Module {
  constructor() {
    super({
      name: "Username",
      id: "username",
      method: "username",
      args: [
        new ModuleArgument({
          name: "firstName",
          label: { en: "first name", es: "nombre" },
          description: { en: "User's first name", es: "Nombre del usuario" },
          config: { type: ArgumentType.Text },
        }),
        new ModuleArgument({
          name: "lastName",
          label: { en: "last name", es: "apellido" },
          description: { en: "User's last name", es: "Apellido del usuario" },
          config: { type: ArgumentType.Text },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.internet.username({
      firstName: args.text("firstName"),
      lastName: args.text("lastName"),
    })
  }
}

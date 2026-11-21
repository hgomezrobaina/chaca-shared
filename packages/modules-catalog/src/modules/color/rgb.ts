import { modules } from "chaca"
import { ArgumentType } from "../../argument-type"
import { ModuleArgument } from "../../module-argument"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class Rgb extends Module {
  constructor() {
    super({
      name: "Rgb",
      id: "rgb",
      method: "rgb",
      args: [
        new ModuleArgument({
          name: "format",
          label: { en: "format", es: "formato" },
          description: { en: "Format of the color to generate", es: "Formato del color a generar" },
          config: { type: ArgumentType.Select, values: ["binary", "css", "hex"], default: "'hex'" },
        }),
        new ModuleArgument({
          name: "includeAlpha",
          label: { en: "include alpha", es: "incluir alfa" },
          description: {
            en: "Adds an alpha value to the generated color",
            es: "Añade un valor alpha al color generado",
          },
          config: { type: ArgumentType.Boolean, default: "false" },
        }),
        new ModuleArgument({
          name: "casing",
          label: { en: "casing", es: "caja" },
          description: {
            en: "Letter case for the generated color. Only applies when the format is 'hex'",
            es: "Tamaño de letra para el color generado. Solo es aplicable cuando el formato tiene valor 'hex'",
          },
          config: {
            type: ArgumentType.Select,
            values: ["lower", "mixed", "upper"],
            default: "'mixed'",
          },
        }),
        new ModuleArgument({
          name: "prefix",
          label: { en: "prefix", es: "prefijo" },
          description: {
            en: "String that appears at the start of the generated color",
            es: "Cadena de texto que aparece al inicio del color generado",
          },
          config: { type: ArgumentType.Text, default: "'#'" },
        }),
      ],
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.color.rgb({
      format: args.select("format") as "binary" | "css" | "hex" | undefined,
      includeAlpha: args.bool("includeAlpha"),
      casing: args.select("casing") as "lower" | "mixed" | "upper" | undefined,
      prefix: args.text("prefix"),
    })
  }
}

import { Cmyk } from "./cmyk"
import { ColorByCssColorSpace } from "./color-by-css-color-space"
import { CssSupportedFunction } from "./css-supported-function"
import { CssSupportedSpace } from "./css-supported-space"
import { Hsl } from "./hsl"
import { Human } from "./human"
import { Hwb } from "./hwb"
import { Lch } from "./lch"
import { Rgb } from "./rgb"
import { ModuleSection } from "../../module-section"

export class ColorSection extends ModuleSection {
  constructor() {
    super({
      name: "Color",
      id: "color",
      method: "color",
      constants: ["cssFunctions", "cssSpaces", "human"],
      options: [
        new Cmyk(),
        new ColorByCssColorSpace(),
        new CssSupportedFunction(),
        new CssSupportedSpace(),
        new Hsl(),
        new Human(),
        new Hwb(),
        new Lch(),
        new Rgb(),
      ],
    })
  }
}

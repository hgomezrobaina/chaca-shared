import { Alphanumeric } from "./alphanumeric"
import { Bigint } from "./bigint"
import { BinaryCode } from "./binary-code"
import { Boolean } from "./boolean"
import { Character } from "./character"
import { Characters } from "./characters"
import { Float } from "./float"
import { Hexadecimal } from "./hexadecimal"
import { Int } from "./int"
import { Matrix } from "./matrix"
import { Number } from "./number"
import { Numeric } from "./numeric"
import { Octal } from "./octal"
import { SpecialCharacter } from "./special-character"
import { ModuleSection } from "../../module-section"

export class DatatypeSection extends ModuleSection {
  constructor() {
    super({
      name: "Datatype",
      id: "datatype",
      method: "datatype",
      constants: [
        "upperCharacters",
        "lowerCharacters",
        "mixedCharacters",
        "specialCharacters",
        "numbers",
      ],
      options: [
        new Alphanumeric(),
        new Bigint(),
        new BinaryCode(),
        new Boolean(),
        new Character(),
        new Characters(),
        new Float(),
        new Hexadecimal(),
        new Int(),
        new Matrix(),
        new Number(),
        new Numeric(),
        new Octal(),
        new SpecialCharacter(),
      ],
    })
  }
}

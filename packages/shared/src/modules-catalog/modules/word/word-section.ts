import { Adjective } from "./adjective"
import { Adverb } from "./adverb"
import { Conjuction } from "./conjuction"
import { Interjection } from "./interjection"
import { Noun } from "./noun"
import { Preposition } from "./preposition"
import { Verb } from "./verb"
import { ModuleSection } from "../../module-section"

export class WordSection extends ModuleSection {
  constructor() {
    super({
      name: "Word",
      id: "word",
      method: "word",
      constants: ["words"],
      options: [
        new Adjective(),
        new Adverb(),
        new Conjuction(),
        new Interjection(),
        new Noun(),
        new Preposition(),
        new Verb(),
      ],
    })
  }
}

import { Paragraph } from "./paragraph"
import { Paragraphs } from "./paragraphs"
import { Sentence } from "./sentence"
import { Sentences } from "./sentences"
import { Slug } from "./slug"
import { Word } from "./word"
import { Words } from "./words"
import { ModuleSection } from "../../module-section"

export class LoremSection extends ModuleSection {
  constructor() {
    super({
      name: "Lorem",
      id: "lorem",
      method: "lorem",
      constants: [],
      options: [
        new Paragraph(),
        new Paragraphs(),
        new Sentence(),
        new Sentences(),
        new Slug(),
        new Word(),
        new Words(),
      ],
    })
  }
}

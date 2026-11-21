import { TranslationConfig } from "../../i18n/languages"

interface DocVideoProps {
  src: TranslationConfig
  poster: TranslationConfig
  width: number
  height: number
}

export class DocVideo {
  readonly src: TranslationConfig
  readonly poster: TranslationConfig
  readonly width: number
  readonly height: number

  constructor({ src, poster, width, height }: DocVideoProps) {
    this.src = src
    this.poster = poster
    this.width = width
    this.height = height
  }
}

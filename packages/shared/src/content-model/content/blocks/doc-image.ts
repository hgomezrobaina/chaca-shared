import { TranslationConfig } from "../../i18n/languages"

interface DocImageProps {
  src: TranslationConfig
  alt: TranslationConfig
}

export class DocImage {
  readonly src: TranslationConfig
  readonly alt: TranslationConfig

  constructor({ src, alt }: DocImageProps) {
    this.src = src
    this.alt = alt
  }
}

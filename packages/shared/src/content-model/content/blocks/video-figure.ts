import { TranslationConfig } from "../../i18n/languages"
import { DocBlock } from "./doc-block"
import { DocVideo } from "./doc-video"
import { Heading } from "./heading"

interface VideoFigureProps {
  video: DocVideo
  label: TranslationConfig
  full?: boolean
}

export class VideoFigure extends DocBlock {
  readonly video: DocVideo
  readonly label: TranslationConfig
  readonly full: boolean

  constructor({ video, label, full = false }: VideoFigureProps) {
    super()
    this.video = video
    this.label = label
    this.full = full
  }

  headings(): Heading[] {
    return []
  }
}

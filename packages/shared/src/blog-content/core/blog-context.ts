import { DocVideo } from "@chacajs/content-model"

interface BlogContextProps {
  releaseNotesVideo: DocVideo
  authorImage: string
}

export class BlogContext {
  readonly releaseNotesVideo: DocVideo
  readonly authorImage: string

  constructor({ releaseNotesVideo, authorImage }: BlogContextProps) {
    this.releaseNotesVideo = releaseNotesVideo
    this.authorImage = authorImage
  }
}

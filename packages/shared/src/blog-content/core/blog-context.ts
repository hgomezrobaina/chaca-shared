import { DocVideo } from "../../content-model"
import { MissingPostVideoError } from "../errors/missing-post-video-error"

interface BlogContextProps {
  /** El vídeo de cada post que muestra uno, por el `id` del post. */
  postVideos: Record<string, DocVideo>
  authorImage: string
}

export class BlogContext {
  private readonly postVideos: Record<string, DocVideo>
  readonly authorImage: string

  constructor({ postVideos, authorImage }: BlogContextProps) {
    this.postVideos = postVideos
    this.authorImage = authorImage
  }

  /**
   * El vídeo del post `postId`. Falla si quien construye el contexto no lo dio: un post que pide su
   * vídeo y no lo encuentra es un error de cableado en la app, no un post sin vídeo.
   */
  video(postId: string): DocVideo {
    const video = this.postVideos[postId]

    if (video === undefined) {
      throw new MissingPostVideoError(postId)
    }

    return video
  }
}

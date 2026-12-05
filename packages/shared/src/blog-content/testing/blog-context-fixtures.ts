import { DocVideo } from "../../content-model"

/**
 * Las piezas que toma `BlogContext` de `chaca-web`: los vídeos solo los leen los posts de release
 * (`release-2-3` y `release-3-0`), así que una prueba que las necesite construye el contexto con estos
 * valores, no con los reales.
 */
export const FAKE_POST_VIDEO: DocVideo = {
  src: { en: "/videos/fake-release-notes.mp4", es: "/videos/fake-release-notes.mp4" },
  poster: { en: "/videos/fake-release-notes.jpg", es: "/videos/fake-release-notes.jpg" },
  width: 1,
  height: 1,
}

/** Un vídeo falso por cada post que muestra uno. */
export const FAKE_POST_VIDEOS: Record<string, DocVideo> = {
  "chaca-2-3": FAKE_POST_VIDEO,
  "chaca-3-0": FAKE_POST_VIDEO,
}

export const FAKE_AUTHOR_IMAGE = "/images/fake-author.webp"

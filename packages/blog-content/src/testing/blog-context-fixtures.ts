import { DocVideo } from "@chacajs/content-model"

/**
 * Las dos piezas que hoy toma `BlogContext` de `chaca-web`: solo las lee `release-2-3.content()`,
 * así que una prueba que las necesite construye el contexto con estos valores, no con los reales.
 */
export const FAKE_RELEASE_NOTES_VIDEO: DocVideo = {
  src: { en: "/videos/fake-release-notes.mp4", es: "/videos/fake-release-notes.mp4" },
  poster: { en: "/videos/fake-release-notes.jpg", es: "/videos/fake-release-notes.jpg" },
  width: 1,
  height: 1,
}

export const FAKE_AUTHOR_IMAGE = "/images/fake-author.webp"

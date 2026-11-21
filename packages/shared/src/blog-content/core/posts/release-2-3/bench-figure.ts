import { DocImage, Figure } from "../../../../content-model"

export const BENCH_FIGURE = new Figure({
  image: new DocImage({
    src: {
      en: "/images/blog/bench-2-3-1-en.png",
      es: "/images/blog/bench-2-3-1-es.png",
    },
    alt: {
      en: "Relational dataset generation, chaca v2.3.0 vs v2.3.1: 487.5 µs to 344.4 µs with 35 documents (1.4x faster), 14.22 ms to 4.75 ms with 350 (3.0x) and 1.02 s to 167.23 ms with 3500 (6.1x)",
      es: "Generación de un dataset relacional, chaca v2.3.0 frente a v2.3.1: de 487,5 µs a 344,4 µs con 35 documentos (1,4x más rápido), de 14,22 ms a 4,75 ms con 350 (3,0x) y de 1,02 s a 167,23 ms con 3500 (6,1x)",
    },
  }),
  full: true,
})

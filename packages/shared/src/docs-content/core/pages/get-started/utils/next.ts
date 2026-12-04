import { Heading, HeadingLevel, InlineCode, Paragraph, Text } from "../../../../../content-model"
import { UtilMethodBuilder } from "./util-method-builder"

export const NEXT = new Heading({
  level: HeadingLevel.Two,
  id: "next",
  title: { es: "next", en: "next" },
  code: true,
})

const code = `
chaca.utils.next() // 0.6137
chaca.seeded({ seed: 42 }).utils.next() // always the same value for seed 42
`

export const NEXT_BLOCKS = UtilMethodBuilder.build({
  heading: NEXT,
  intro: [
    new Paragraph([
      new Text({
        es: "Devuelve un número pseudoaleatorio en el intervalo ",
        en: "Returns a pseudo-random number in the interval ",
      }),
      new InlineCode("[0, 1)"),
      new Text({
        es: ". Todo valor aleatorio de Chaca sale de aquí, así que con una semilla ",
        en: ". Every random value in Chaca comes from here, so with a seed ",
      }),
      new InlineCode("chaca.seeded({ seed })"),
      new Text({
        es: " también es reproducible.",
        en: " it is reproducible too.",
      }),
    ]),
  ],
  params: [],
  code,
})

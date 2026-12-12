import { Information, InformationType, Paragraph, Text } from "../../../../../content-model"

/** Regla de negocio 5: tanto esta página como el post dicen que el benchmark lo mide el propio
 * proyecto y que no es independiente. */
export const DISCLOSURE_WARNING_BLOCK = new Information({
  type: InformationType.Warning,
  title: {
    en: "This benchmark is run by the Chaca project itself",
    es: "Este benchmark lo mide el propio proyecto Chaca",
  },
  blocks: [
    new Paragraph([
      new Text({
        es: "No es un benchmark independiente. Las cifras de esta página se obtuvieron con el código de este repositorio, y cualquiera puede repetir exactamente la misma corrida con las órdenes de abajo.",
        en: "It is not an independent benchmark. The figures on this page were produced with this repository's own code, and anyone can reproduce the exact same run with the commands below.",
      }),
    ]),
  ],
})

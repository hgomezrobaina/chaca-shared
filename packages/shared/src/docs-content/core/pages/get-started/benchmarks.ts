import { DocContent, Heading, HeadingLevel, Paragraph, Text } from "../../../../content-model"
import { DocPage } from "../../base/doc-page"
import { BEHIND_LIST_BLOCK } from "./benchmarks/behind-list"
import { CONTEXT_TABLE_BLOCK } from "./benchmarks/context-table"
import { DISCLOSURE_WARNING_BLOCK } from "./benchmarks/disclosure-warning"
import { FORMAT_SIZE_BLOCKS } from "./benchmarks/format-size-table"
import { MEMORY_CHART_BLOCK } from "./benchmarks/memory-chart"
import { RELATIONAL_DATASET_BLOCKS } from "./benchmarks/relational-dataset-table"
import { REPRODUCE_SNIPPET_BLOCK } from "./benchmarks/reproduce-snippet"
import { SIZE_SWEEP_CHART_BLOCK } from "./benchmarks/size-sweep-chart"
import { SPEED_CHART_BLOCK } from "./benchmarks/speed-chart"
import { UNIQUENESS_CHART_BLOCK } from "./benchmarks/uniqueness-chart"

export const ABOUT = new Heading({
  level: HeadingLevel.Two,
  id: "overview",
  title: { en: "About this benchmark", es: "Sobre este benchmark" },
})
export const METHOD = new Heading({
  level: HeadingLevel.Two,
  id: "method",
  title: { en: "How it was measured", es: "Cómo se midió" },
})
export const SPEED = new Heading({
  level: HeadingLevel.Two,
  id: "speed",
  title: { en: "Speed", es: "Velocidad" },
})
export const UNIQUENESS = new Heading({
  level: HeadingLevel.Two,
  id: "uniqueness",
  title: { en: "Uniqueness", es: "Unicidad" },
})
export const MEMORY = new Heading({
  level: HeadingLevel.Two,
  id: "memory",
  title: { en: "Memory and output size", es: "Memoria y peso de la salida" },
})
export const BEHIND = new Heading({
  level: HeadingLevel.Two,
  id: "behind",
  title: { en: "Where Chaca falls behind", es: "Dónde queda Chaca por debajo" },
})

export class BenchmarksPage extends DocPage {
  constructor() {
    super({
      slug: "benchmarks",
      title: { en: "Benchmarks", es: "Benchmarks" },
      description: {
        es: "Compara la velocidad, la unicidad y el peso de la salida de Chaca frente a @faker-js/faker, chance y @ngneat/falso",
        en: "Compare the speed, uniqueness and output size of Chaca against @faker-js/faker, chance and @ngneat/falso",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      ABOUT,
      new Paragraph([
        new Text({
          es: "Esta página compara a Chaca contra las tres librerías de npm más cercanas en lo que hacen: ",
          en: "This page compares Chaca against the three npm libraries closest to what it does: ",
        }),
        new Text({
          es: "@faker-js/faker, chance y @ngneat/falso.",
          en: "@faker-js/faker, chance and @ngneat/falso.",
        }),
      ]),
      DISCLOSURE_WARNING_BLOCK,
      METHOD,
      new Paragraph([
        new Text({
          es: "Las cuatro librerías se midieron en la misma corrida, en la misma máquina, sobre el código ya construido (no sobre el código fuente), que es como cualquiera de ellas se instala de verdad.",
          en: "All four libraries were measured in the same run, on the same machine, against the already-built code (not the source), which is how any of them actually gets installed.",
        }),
      ]),
      CONTEXT_TABLE_BLOCK,
      new Paragraph([
        new Text({
          es: "Cualquiera puede repetir exactamente esta corrida con las siguientes órdenes.",
          en: "Anyone can reproduce this exact run with the following commands.",
        }),
      ]),
      REPRODUCE_SNIPPET_BLOCK,
      SPEED,
      new Paragraph([
        new Text({
          es: "Una llamada por operación, comparada contra la misma operación en cada competidor. Se publican las 17 operaciones medidas, gane o no Chaca en cada una.",
          en: "One call per operation, compared against the same operation in each competitor. All 17 measured operations are published, whether or not Chaca wins each one.",
        }),
      ]),
      SPEED_CHART_BLOCK,
      new Paragraph([
        new Text({
          es: "La misma comparación, generando un arreglo de documentos del mismo schema a tres tamaños.",
          en: "The same comparison, generating an array of documents from the same schema at three sizes.",
        }),
      ]),
      SIZE_SWEEP_CHART_BLOCK,
      ...RELATIONAL_DATASET_BLOCKS,
      UNIQUENESS,
      new Paragraph([
        new Text({
          es: "Porcentaje de valores distintos en 10 000 llamadas. A diferencia de la velocidad, esto no depende de la máquina: depende de cuánta variedad tiene el catálogo de cada librería para esa operación.",
          en: "Percentage of distinct values across 10,000 calls. Unlike speed, this doesn't depend on the machine: it depends on how much variety each library's catalog has for that operation.",
        }),
      ]),
      UNIQUENESS_CHART_BLOCK,
      MEMORY,
      new Paragraph([
        new Text({
          es: "Heap usado al generar 5 000 documentos con cada librería, y el peso de la salida de Chaca al exportarla en cada formato soportado.",
          en: "Heap used generating 5,000 documents with each library, and the weight of Chaca's output when exported in each supported format.",
        }),
      ]),
      MEMORY_CHART_BLOCK,
      ...FORMAT_SIZE_BLOCKS,
      BEHIND,
      new Paragraph([
        new Text({
          es: "Esta sección no es un apéndice: es la que hace creíbles las otras tres. En ninguna de estas operaciones Chaca es la más rápida.",
          en: "This section isn't an appendix: it's what makes the other three credible. Chaca isn't the fastest in any of these operations.",
        }),
      ]),
      BEHIND_LIST_BLOCK,
    ])
  }
}

export const BENCHMARKS = new BenchmarksPage()

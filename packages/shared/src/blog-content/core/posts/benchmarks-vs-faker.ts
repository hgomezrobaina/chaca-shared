import {
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../content-model"
import { BENCHMARKS, BENCHMARKS_METHOD } from "../../../docs-content"
import { BlogPost } from "../blog-post"
import { SPEED_CHART_BLOCK } from "./benchmarks-vs-faker/speed-chart"

export const METHOD = new Heading({
  level: HeadingLevel.Two,
  id: "method",
  title: { en: "The method", es: "El método" },
})

export const RESULTS = new Heading({
  level: HeadingLevel.Two,
  id: "results",
  title: { en: "The results", es: "Los resultados" },
})

export const BEHIND = new Heading({
  level: HeadingLevel.Two,
  id: "behind",
  title: { en: "Where Chaca loses", es: "Dónde pierde Chaca" },
})

class BenchmarksVsFakerPost extends BlogPost {
  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          en: "Chaca has never published a controlled comparison against the libraries most people reach for first — ",
          es: "Chaca nunca había publicado una comparación controlada contra las librerías a las que la mayoría recurre primero — ",
        }),
        new InlineCode("@faker-js/faker"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("chance"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("@ngneat/falso"),
        new Text({
          en: ". This post explains how that measurement was done and what came out of it, including the operations where Chaca is not the fastest.",
          es: ". Este post explica cómo se hizo esa medición y qué salió de ella, incluidas las operaciones en las que Chaca no es la más rápida.",
        }),
      ]),
      new Information({
        type: InformationType.Warning,
        title: { en: "run by Chaca itself", es: "lo mide el propio Chaca" },
        blocks: [
          new Paragraph([
            new Text({
              en: "This is not an independent benchmark. It was run with this project's own code, against the other three libraries as they are installed from npm, and anyone can reproduce it.",
              es: "No es un benchmark independiente. Se corrió con el código de este mismo proyecto, contra las otras tres librerías tal como se instalan desde npm, y cualquiera puede reproducirlo.",
            }),
          ]),
        ],
      }),
      METHOD,
      new Paragraph([
        new Text({
          en: "The 17 operations compared are the ones that exist in all — or almost all — four libraries: generating a single value per call, like a UUID, an email or a past date. Two larger shapes were added too: an array of documents from the same schema, at three sizes, and a relational dataset — something none of the three competitors can generate at all.",
          es: "Las 17 operaciones comparadas son las que existen en las cuatro librerías, o en casi todas: generar un solo valor por llamada, como un UUID, un correo o una fecha pasada. Se añadieron dos formas más grandes: un arreglo de documentos del mismo schema, a tres tamaños, y un dataset relacional — algo que ninguno de los tres competidores puede generar.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: '"Equivalent" has one meaning here: the same unit of work and the same observable result. When a competitor has no method for an operation, that cell says ',
          es: "«Equivalente» tiene un único significado aquí: la misma unidad de trabajo y el mismo resultado observable. Cuando un competidor no tiene un método para una operación, esa celda dice ",
        }),
        new InlineCode("no equivalent"),
        new Text({
          en: ", never a bar of zero length and never a made-up number.",
          es: ", nunca una barra de longitud cero y nunca un número inventado.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "Everything was measured in the same run, on the same laptop, against the already-built code of each of the four libraries — not against Chaca's source, which would not be a fair comparison against three packages installed from npm. The exact machine, versions and date are on the ",
          es: "Todo se midió en la misma corrida, en el mismo portátil, contra el código ya construido de las cuatro librerías — no contra el código fuente de Chaca, que no sería una comparación justa frente a tres paquetes instalados desde npm. La máquina exacta, las versiones y la fecha están en la ",
        }),
        new PageLink({
          target: BENCHMARKS,
          anchor: () => {
            return BENCHMARKS_METHOD
          },
          text: [new Text({ en: "benchmarks page", es: "página de benchmarks" })],
        }),
        new Text({ en: ".", es: "." }),
      ]),
      new Paragraph([
        new Text({
          en: "Measuring on a laptop means noise: two runs of the exact same code can differ by up to 9.6%. Nothing below a floor of 10 percentage points is published as a real difference, and every figure here was checked stable across two independent runs before it was written down. Only one operation failed that check: ",
          es: "Medir en un portátil significa ruido: dos corridas del mismo código pueden diferir hasta un 9,6 %. Nada por debajo de un suelo de 10 puntos porcentuales se publica como una diferencia real, y cada cifra de aquí se comprobó estable en dos corridas independientes antes de escribirse. Solo una operación no pasó esa comprobación: ",
        }),
        new InlineCode("zip-code"),
        new Text({
          en: ", where faker and falso swapped first place between runs — so it is published as a tie, not as a win for either.",
          es: ", donde faker y falso se intercambiaron el primer lugar entre corridas — así que se publica como un empate, no como una victoria de ninguna de las dos.",
        }),
      ]),
      RESULTS,
      new Paragraph([
        new Text({
          en: "Chaca is the fastest, or tied for fastest, in most of the 17 operations — generating a UUID, a full name or a URL in under a microsecond, well ahead of the three competitors. But not in all of them: six operations have a clear, reproducible winner that is not Chaca. The chart below has all 17, both the wins and the losses.",
          es: "Chaca es la más rápida, o va empatada en el primer lugar, en la mayoría de las 17 operaciones — generar un UUID, un nombre completo o una URL en menos de un microsegundo, por delante de las tres competidoras. Pero no en todas: seis operaciones tienen una ganadora clara y reproducible que no es Chaca. El gráfico de abajo trae las 17, tanto las victorias como las derrotas.",
        }),
      ]),
      SPEED_CHART_BLOCK,
      BEHIND,
      new Paragraph([
        new Text({
          en: "Chaca is not the fastest generating an email, a decimal, a hexadecimal string, an alphanumeric string, a single word or a country name — in every one of those, falso or faker is ahead by more than the noise floor. There is also one operation Chaca cannot generate at all: a city name, which only the three competitors have.",
          es: "Chaca no es la más rápida generando un correo, un decimal, una cadena hexadecimal, una cadena alfanumérica, una sola palabra o un nombre de país — en todas esas, falso o faker va por delante por más del suelo de ruido. También hay una operación que Chaca no genera: un nombre de ciudad, que solo tienen las tres competidoras.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "None of this is hidden to make the headline number look better. There is no concrete plan to optimize these specific operations today — they will simply keep being remeasured on every release, and any real improvement will be published on the same page, not announced on faith.",
          es: "Nada de esto se esconde para que la cifra titular luzca mejor. Hoy no hay un plan concreto para optimizar estas operaciones puntuales — simplemente se seguirán remidiendo en cada versión, y cualquier mejora real se publicará en la misma página, no se anunciará de palabra.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "The full comparison — uniqueness, memory and output size, and the exact commands to reproduce all of it — lives on the ",
          es: "La comparación completa — unicidad, memoria y peso de la salida, y las órdenes exactas para reproducir todo esto — vive en la ",
        }),
        new PageLink({
          target: BENCHMARKS,
          text: [new Text({ en: "benchmarks page", es: "página de benchmarks" })],
        }),
        new Text({
          en: ", which is where these figures are kept up to date, not here.",
          es: ", que es donde estas cifras se mantienen al día, no aquí.",
        }),
      ]),
    ])
  }
}

export const BENCHMARKS_POST = new BenchmarksVsFakerPost({
  id: "benchmarks-vs-faker",
  date: new Date(2026, 10, 4),
  time: 6,
  title: {
    en: "Chaca vs faker, chance and falso: a benchmark run by Chaca itself",
    es: "Chaca frente a faker, chance y falso: un benchmark que mide el propio Chaca",
  },
  image: "/images/blog/benchmarks-vs-faker.webp",
  authorName: "Héctor Gómez",
  description: {
    en: "A controlled, reproducible comparison of Chaca against @faker-js/faker, chance and @ngneat/falso across 17 operations — the method, the noise floor, and the operations where Chaca is not the fastest.",
    es: "Una comparación controlada y reproducible de Chaca frente a @faker-js/faker, chance y @ngneat/falso en 17 operaciones — el método, el suelo de ruido, y las operaciones en las que Chaca no es la más rápida.",
  },
})

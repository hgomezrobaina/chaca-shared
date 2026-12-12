import {
  DocContent,
  ExternalUrl,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  Italic,
  Paragraph,
  Text,
  VideoFigure,
} from "../../../content-model"
import { BlogContext } from "../blog-context"
import { BlogPost } from "../blog-post"
import { BENCH_FIGURE } from "./release-2-3/bench-figure"
import { ERRORS_EXAMPLE } from "./release-2-3/errors-example"
import { ERRORS_LIST } from "./release-2-3/errors-list"
import { IMAGE_URL_EXAMPLE } from "./release-2-3/image-url-example"
import { UPGRADE_LIST } from "./release-2-3/upgrade-list"
import { VIN_EXAMPLE } from "./release-2-3/vin-example"

const CHANGELOG_URL = "https://github.com/hgomezrobaina/chaca/blob/main/CHANGELOG.md"
const VIN_WIKIPEDIA_URL = "https://en.wikipedia.org/wiki/Vehicle_identification_number"

export const ERRORS = new Heading({
  level: HeadingLevel.Two,
  id: "errors",
  title: {
    en: "Errors now say which field caused them",
    es: "Los errores ahora dicen qué campo los provocó",
  },
})

export const VIN = new Heading({
  level: HeadingLevel.Two,
  id: "vin",
  title: {
    en: "Vehicle identification numbers",
    es: "Números de identificación de vehículos",
  },
})

export const IMAGES = new Heading({
  level: HeadingLevel.Two,
  id: "images",
  title: {
    en: "The image module works again",
    es: "El módulo de imágenes vuelve a funcionar",
  },
})

export const PERFORMANCE = new Heading({
  level: HeadingLevel.Two,
  id: "performance",
  title: {
    en: "2.3.1: relational datasets, six times faster",
    es: "2.3.1: los datasets relacionales, seis veces más rápidos",
  },
})

export const UPGRADE = new Heading({
  level: HeadingLevel.Two,
  id: "upgrade",
  title: { en: "What to check when upgrading", es: "Qué revisar al actualizar" },
})

class Release23Post extends BlogPost {
  content(context: BlogContext): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          en: "Chaca 2.3.0 is out. It is a smaller release than 2.2, and most of it goes into one thing: when a function inside your schema throws, the error now tells you where it came from. There is also a new method in the vehicle module, and the fix of something that had been quietly broken for a while — every single ",
          es: "Chaca 2.3.0 ya está disponible. Es una versión más pequeña que la 2.2, y casi todo va a una misma cosa: cuando una función dentro de tu esquema lanza un error, ahora ese error te dice de dónde salió. También hay un método nuevo en el módulo de vehículos, y el arreglo de algo que llevaba roto en silencio bastante tiempo — todos y cada uno de los métodos de ",
        }),
        new InlineCode("modules.image"),
        new Text({
          en: " method was returning a url that no longer resolved. And a day later came 2.3.1, which adds nothing at all but makes generating relational data six times faster.",
          es: " devolvían una url que ya no resolvía. Y un día después llegó la 2.3.1, que no añade absolutamente nada pero deja la generación de datos relacionales seis veces más rápida.",
        }),
      ]),
      new VideoFigure({
        video: context.video(this.id),
        label: {
          en: "Everything in Chaca 2.3 and 2.3.1, one beat per change",
          es: "Todo lo de Chaca 2.3 y 2.3.1, un tiempo por novedad",
        },
        full: true,
      }),
      ERRORS,
      new Paragraph([
        new Text({
          en: "Until now, if a ",
          es: "Hasta ahora, si una función ",
        }),
        new InlineCode("custom"),
        new Text({
          en: " function threw, the error propagated exactly as it was thrown. In a schema with thirty fields that message told you almost nothing: you knew something had failed, but not which field, not in which document, and not at what point of the generation.",
          es: " lanzaba un error, ese error se propagaba tal cual. En un esquema de treinta campos ese mensaje no te decía casi nada: sabías que algo había fallado, pero no qué campo, ni en qué documento, ni en qué punto de la generación.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "Now every function you can hand to a schema is wrapped with that context — ",
          es: "Ahora todas las funciones que le puedes pasar a un esquema se envuelven con ese contexto — ",
        }),
        new InlineCode("custom"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("isArray"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("possibleNull"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("pick.count"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("probability.chance"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("ref.where"),
        new Text({ en: ":", es: ":" }),
      ]),
      ERRORS_EXAMPLE,
      ERRORS_LIST,
      new Paragraph([
        new Text({
          en: "The original error is never lost: it stays untouched in ",
          es: "El error original nunca se pierde: queda intacto en ",
        }),
        new InlineCode("originalError"),
        new Text({ en: " and in the standard ", es: " y en el " }),
        new InlineCode("cause"),
        new Text({ en: ". And a ", es: " estándar. Y un " }),
        new InlineCode("ChacaError"),
        new Text({
          en: " thrown from inside one of your functions — for example while reading another field through the ",
          es: " lanzado desde dentro de una de tus funciones — por ejemplo al leer otro campo a través del ",
        }),
        new InlineCode("store"),
        new Text({
          en: " — is never wrapped: it already carries its own context and its own type, so rethrowing it as it is keeps the deepest, most useful error visible to your ",
          es: " — no se envuelve nunca: ya lleva su propio contexto y su propio tipo, así que relanzarlo tal cual mantiene visible el error más profundo y más útil para tus comprobaciones con ",
        }),
        new InlineCode("instanceof"),
        new Text({ en: " checks.", es: "." }),
      ]),
      VIN,
      new Paragraph([
        new InlineCode("modules.vehicle.vin()"),
        new Text({
          en: " returns a 17-character Vehicle Identification Number following ",
          es: " devuelve un número de identificación de vehículo de 17 caracteres siguiendo la ",
        }),
        new ExternalUrl({ url: VIN_WIKIPEDIA_URL, text: { en: "ISO 3779", es: "ISO 3779" } }),
        new Text({
          en: ". The check digit at position 9 is computed with the same algorithm real-world VIN validators use, so the result does not merely look plausible — it actually validates.",
          es: ". El dígito de control de la posición 9 se calcula con el mismo algoritmo que usan los validadores de VIN reales, así que el resultado no solo parece plausible — valida de verdad.",
        }),
      ]),
      VIN_EXAMPLE,
      new Paragraph([
        new Text({
          en: "It also starts with one of a curated list of real World Manufacturer Identifiers — exposed as ",
          es: "Además empieza por uno de una lista curada de World Manufacturer Identifiers reales — expuestos en ",
        }),
        new InlineCode("modules.vehicle.constants.wmi"),
        new Text({
          en: " if you want to use them directly — and encodes a model year at position 10, which you can fix with the ",
          es: " por si quieres usarlos directamente — y codifica un año de modelo en la posición 10, que puedes fijar con la opción ",
        }),
        new InlineCode("year"),
        new Text({ en: " option.", es: "." }),
      ]),
      IMAGES,
      new Paragraph([
        new Text({
          en: "Every method of ",
          es: "Todos los métodos de ",
        }),
        new InlineCode("modules.image"),
        new Text({ en: " pointed at ", es: " apuntaban a " }),
        new InlineCode("lexica.art"),
        new Text({
          en: ", whose API now answers ",
          es: ", cuya API responde ahora ",
        }),
        new InlineCode("500"),
        new Text({ en: " (and ", es: " (y " }),
        new InlineCode("403"),
        new Text({
          en: " from Cloudflare at the root), and ",
          es: " desde Cloudflare en la raíz), y ",
        }),
        new InlineCode("animatedAvatar"),
        new Text({ en: " pointed at ", es: " apuntaba a " }),
        new InlineCode("api.multiavatar.com"),
        new Text({
          en: ", which now answers ",
          es: ", que responde ",
        }),
        new InlineCode("403"),
        new Text({
          en: ". In practice the whole module was generating dead links.",
          es: ". En la práctica el módulo entero estaba generando enlaces muertos.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "Looking closely turned up something worse: those were never image urls in the first place. ",
          es: "Al mirarlo de cerca apareció algo peor: aquello nunca fueron urls de imagen. ",
        }),
        new InlineCode("https://lexica.art/api/v1/search?q=..."),
        new Text({ en: " is a ", es: " es un endpoint de " }),
        new Italic([new Text({ en: "search", es: "búsqueda" })]),
        new Text({
          en: " endpoint that responds with JSON, so the value could not have worked inside an ",
          es: " que responde JSON, así que el valor no habría funcionado dentro de un ",
        }),
        new InlineCode("<img src>"),
        new Text({
          en: " even back when the service was up.",
          es: " ni siquiera cuando el servicio estaba en pie.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "For the same reason ",
          es: "Por lo mismo, ",
        }),
        new InlineCode("width"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("height"),
        new Text({
          en: " did nothing: they were appended as query params to an endpoint that does not accept them. All image methods now return urls served by ",
          es: " no hacían nada: se añadían como query params a un endpoint que no los acepta. Ahora todos los métodos devuelven urls servidas por ",
        }),
        new ExternalUrl({
          url: "https://loremflickr.com",
          text: { en: "loremflickr", es: "loremflickr" },
        }),
        new Text({
          en: ", where the size is part of the path and is actually honoured, and where a category with spaces becomes a list of tags instead of a url the host rejects with ",
          es: ", donde el tamaño forma parte de la ruta y se respeta de verdad, y donde una categoría con espacios se convierte en una lista de tags en lugar de una url que el host rechaza con ",
        }),
        new InlineCode("403"),
        new Text({ en: ":", es: ":" }),
      ]),
      IMAGE_URL_EXAMPLE,
      new Paragraph([
        new InlineCode("animatedAvatar"),
        new Text({
          en: " now returns a ",
          es: " devuelve ahora una url de ",
        }),
        new ExternalUrl({ url: "https://dicebear.com", text: { en: "dicebear", es: "dicebear" } }),
        new Text({
          en: " url, and its seed range went from 1,000 to 1,000,000 possible avatars — so a large dataset no longer repeats the same handful of faces.",
          es: ", y su rango de semillas pasó de 1.000 a 1.000.000 de avatares posibles — así que un dataset grande ya no repite el mismo puñado de caras.",
        }),
      ]),
      PERFORMANCE,
      new Paragraph([
        new Text({
          en: "A day after 2.3.0 came 2.3.1, and it adds nothing you can call: what you were already doing simply runs faster. Generating the relational dataset the benchmarks use — four schemas with references, filters and ",
          es: "Un día después de la 2.3.0 llegó la 2.3.1, y no añade nada que puedas llamar: lo que ya hacías, simplemente, va más rápido. Generar el dataset relacional que usan los benchmarks — cuatro esquemas con referencias, filtros y consultas al ",
        }),
        new InlineCode("store"),
        new Text({
          en: " lookups — went from 1.02 s to 167 ms at 3500 documents.",
          es: " — pasó de 1,02 s a 167 ms con 3500 documentos.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "The interesting part is not the multiplier, it is its shape. At 35 documents the gain is 1.4x; at 350, 3.0x; at 3500, 6.1x. What was wrong was not a flat slowness but a cost that grew faster than the dataset itself — the bigger it got, the more disproportionate it became. That is why the scaling factor from 350 to 3500 documents drops from 72x to 35x.",
          es: "Lo interesante no es el múltiplo, es su forma. Con 35 documentos la mejora es de 1,4x; con 350, de 3,0x; con 3500, de 6,1x. Lo que estaba mal no era una lentitud plana sino un coste que crecía más deprisa que el propio dataset: cuanto más grande, más desproporcionado. Por eso el factor de escalado de 350 a 3500 documentos baja de 72x a 35x.",
        }),
      ]),
      BENCH_FIGURE,
      new Paragraph([
        new Text({
          en: "Of the three fixes behind that number, the one most people will notice has nothing to do with references. Building the plain object of a document was quadratic in its number of fields: the loop spread the object built so far into a brand new one for every field, so a document with 20 fields allocated 20 objects of growing size instead of one.",
          es: "De los tres arreglos que hay detrás de esa cifra, el que más gente va a notar no tiene nada que ver con las referencias. Construir el objeto plano de un documento era cuadrático en su número de campos: el bucle metía el objeto construido hasta ese momento dentro de uno nuevo en cada campo, así que un documento de 20 campos asignaba 20 objetos de tamaño creciente en vez de uno.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "That happens everywhere Chaca hands you a document — the ",
          es: "Eso ocurre en todos los sitios donde Chaca te entrega un documento — el ",
        }),
        new InlineCode("currentFields"),
        new Text({ en: " of ", es: " de " }),
        new InlineCode("custom"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("isArray"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("possibleNull"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("pick.count"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("probability.chance"),
        new Text({ en: ", the ", es: ", el " }),
        new InlineCode("refFields"),
        new Text({ en: " of a ", es: " de un " }),
        new InlineCode("ref"),
        new Text({ en: ", what ", es: ", lo que devuelve " }),
        new InlineCode("store.get()"),
        new Text({ en: " returns, and the dataset ", es: " y el propio dataset que sale de " }),
        new InlineCode("generate()"),
        new Text({
          en: " gives you back. The wider your documents, the bigger the difference — and you do not need a single reference to feel it.",
          es: ". Cuanto más anchos tus documentos, mayor la diferencia — y no hace falta que uses ni una referencia para notarlo.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "There is a smaller one too: ",
          es: "Hay otro más pequeño: ",
        }),
        new InlineCode("modules.person.firstName()"),
        new Text({
          en: " is about 11x faster. Called without a ",
          es: " es unas 11 veces más rápido. Llamado sin ",
        }),
        new InlineCode("sex"),
        new Text({
          en: " it rebuilt the whole name list on every call, which made it measurably slower than ",
          es: " reconstruía la lista de nombres entera en cada llamada, y eso hacía que midiera más lento que ",
        }),
        new InlineCode("fullName()"),
        new Text({
          en: " despite doing less work. None of these numbers come from a one-off measurement: every point of the chain is a versioned snapshot in the repository, and ",
          es: " pese a hacer menos trabajo. Ninguna de estas cifras sale de una medición suelta: cada punto de la cadena es un snapshot versionado en el repositorio, y ",
        }),
        new InlineCode("npm run bench:compare v2.3.0 v2.3.1"),
        new Text({ en: " prints them again.", es: " las vuelve a imprimir." }),
      ]),
      UPGRADE,
      new Information({
        type: InformationType.Warning,
        title: { en: "before you upgrade", es: "antes de actualizar" },
        blocks: [
          new Paragraph([
            new Text({
              en: "Nothing in this release changes the shape of your schemas, but three things can break code that depended on the previous output.",
              es: "Nada de esta versión cambia la forma de tus esquemas, pero hay tres cosas que pueden romper código que dependiera de la salida anterior.",
            }),
          ]),
        ],
      }),
      UPGRADE_LIST,
      new Paragraph([
        new Text({ en: "The full detail is in the ", es: "El detalle completo está en el " }),
        new ExternalUrl({ url: CHANGELOG_URL, text: { en: "changelog", es: "changelog" } }),
        new Text({ en: ".", es: "." }),
      ]),
    ])
  }
}

export const RELEASE_2_3_POST = new Release23Post({
  id: "chaca-2-3",
  date: new Date(2026, 8, 21),
  time: 7,
  title: {
    en: "Chaca 2.3: errors that tell you where they came from",
    es: "Chaca 2.3: errores que te dicen de dónde vienen",
  },
  image: "/images/blog/release-2-3.webp",
  authorName: "Héctor Gómez",
  description: {
    en: "When a function inside a schema throws, Chaca 2.3 tells you which field failed, in which document and while doing what. It also adds modules.vehicle.vin and brings the image module back from the dead. And 2.3.1, right behind it, makes generating a relational dataset 6.1x faster — the cost was growing faster than the dataset itself.",
    es: "Cuando una función dentro de un esquema lanza un error, Chaca 2.3 te dice qué campo falló, en qué documento y haciendo qué. Además añade modules.vehicle.vin y revive el módulo de imágenes. Y la 2.3.1, justo detrás, deja la generación de un dataset relacional 6,1 veces más rápida — el coste crecía más deprisa que el propio dataset.",
  },
})

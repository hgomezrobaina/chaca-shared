import {
  DocContent,
  ExternalUrl,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
  VideoFigure,
} from "../../../content-model"
import { SEED } from "../../../docs-content"
import { BlogContext } from "../blog-context"
import { BlogPost } from "../blog-post"
import { DISTRIBUTION_EXAMPLE } from "./release-3-0/distribution-example"
import { FIXES_LIST } from "./release-3-0/fixes-list"
import { LOCALE_EXAMPLE } from "./release-3-0/locale-example"
import { PROPS_MODULES_EXAMPLE } from "./release-3-0/props-modules-example"
import { SEED_EXAMPLE } from "./release-3-0/seed-example"
import { SEEDED_INSTANCE_EXAMPLE } from "./release-3-0/seeded-instance-example"
import { STABLE_FIELDS_EXAMPLE } from "./release-3-0/stable-fields-example"
import { UPGRADE_LIST } from "./release-3-0/upgrade-list"

const CHANGELOG_URL = "https://github.com/hgomezrobaina/chaca/blob/main/CHANGELOG.md"

export const SEED_HEADING = new Heading({
  level: HeadingLevel.Two,
  id: "seed",
  title: {
    en: "3.0.1: one seed, the same data",
    es: "3.0.1: una semilla, los mismos datos",
  },
})

export const FIELD_STREAMS = new Heading({
  level: HeadingLevel.Three,
  id: "field-streams",
  title: {
    en: "Each field draws from its own stream",
    es: "Cada campo tiene su propia secuencia",
  },
})

export const SEEDED_MODULES = new Heading({
  level: HeadingLevel.Three,
  id: "seeded-modules",
  title: {
    en: "The modules in the props, and chaca.seeded",
    es: "Los modules de las props, y chaca.seeded",
  },
})

export const LOCALES = new Heading({
  level: HeadingLevel.Two,
  id: "locales",
  title: {
    en: "3.0.0: languages you register",
    es: "3.0.0: los idiomas se registran",
  },
})

export const DISTRIBUTION = new Heading({
  level: HeadingLevel.Two,
  id: "distribution",
  title: {
    en: "2.4.0: statistical distributions",
    es: "2.4.0: distribuciones estadísticas",
  },
})

export const FIXES = new Heading({
  level: HeadingLevel.Two,
  id: "fixes",
  title: { en: "Fixes", es: "Arreglos" },
})

export const UPGRADE = new Heading({
  level: HeadingLevel.Two,
  id: "upgrade",
  title: { en: "What to check when upgrading", es: "Qué revisar al actualizar" },
})

class Release30Post extends BlogPost {
  content(context: BlogContext): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          en: "Chaca 3 is two releases, and right before them came one that shipped without an announcement. 2.4.0 came out on November 7 with a module of statistical distributions and a fix for small chances in probability fields. 3.0.0 came out on November 21 and changed how languages work: a language is now something you register, no longer a fixed dataset inside the library. 3.0.1 came out on December 4 with the most requested feature for a while: pass a seed and Chaca gives you the same data on every run. The last two change the public API, which is why the version goes up to 3.",
          es: "Chaca 3 son dos versiones, y justo antes salió otra sin anunciarse. La 2.4.0 salió el 7 de noviembre con un módulo de distribuciones estadísticas y un arreglo para las probabilidades pequeñas de los campos probability. La 3.0.0 salió el 21 de noviembre y cambió cómo funcionan los idiomas: ahora un idioma es algo que registras, ya no un conjunto de datos fijo dentro de la librería. La 3.0.1 salió el 4 de diciembre y trae lo más pedido desde hace tiempo: pasas una semilla y Chaca te da los mismos datos en cada ejecución. Las dos últimas cambian la API pública, por eso la versión sube a 3.",
        }),
      ]),
      new VideoFigure({
        video: context.video(this.id),
        label: {
          en: "Everything in Chaca 3, one beat per change",
          es: "Todo lo de Chaca 3, un tiempo por novedad",
        },
        full: true,
      }),
      SEED_HEADING,
      new Paragraph([
        new Text({
          en: "A test that fails on random data is hard to reproduce. You run it again, it passes, and the case that broke it is gone. From 3.0.1, ",
          es: "Un test que falla con datos aleatorios es difícil de repetir. Lo vuelves a ejecutar, pasa, y el caso que lo rompió ya no está. Desde la 3.0.1, ",
        }),
        new InlineCode("seed"),
        new Text({
          en: " solves that: the same schema with the same document count and the same seed gives exactly the same data.",
          es: " resuelve ese problema: el mismo esquema con el mismo número de documentos y la misma semilla da exactamente los mismos datos.",
        }),
      ]),
      SEED_EXAMPLE,
      new Paragraph([
        new Text({
          en: "The seed works everywhere you can generate: ",
          es: "La semilla se acepta en todas las formas de generar: ",
        }),
        new InlineCode("object"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("array"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("transform"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("export"),
        new Text({ en: " on a ", es: " de un " }),
        new InlineCode("Schema"),
        new Text({ en: "; ", es: "; " }),
        new InlineCode("generate"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("transform"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("export"),
        new Text({ en: " on a ", es: " de un " }),
        new InlineCode("Dataset"),
        new Text({ en: "; and in the CLI, with ", es: "; y en el CLI, con " }),
        new InlineCode("--seed"),
        new Text({ en: " or ", es: " o " }),
        new InlineCode("-s"),
        new Text({
          en: ". A seed that is not a safe integer throws ",
          es: ". Una semilla que no es un entero seguro lanza ",
        }),
        new InlineCode("Errors.InvalidSeedError"),
        new Text({
          en: ". If you pass no seed, nothing changes.",
          es: ". Si no pasas semilla, todo funciona como antes.",
        }),
      ]),
      FIELD_STREAMS,
      new Paragraph([
        new Text({
          en: "A naive implementation would use one generator for the whole schema. Adding a field would then shift every value after it, and a test's snapshots would break over a change that has nothing to do with them. Chaca derives a separate stream for each field, from the seed, the schema name, the field route and what the value is drawn for:",
          es: "Una implementación ingenua usaría un solo generador para todo el esquema. Entonces añadir un campo correría todos los valores que vienen detrás, y los snapshots de un test se romperían por un cambio que no tiene nada que ver con ellos. Chaca deriva una secuencia distinta para cada campo, a partir de la semilla, del nombre del esquema, de la ruta del campo y de para qué se saca el valor:",
        }),
      ]),
      STABLE_FIELDS_EXAMPLE,
      new Paragraph([
        new Text({
          en: "For the same reason, reordering the schemas of a dataset or turning on ",
          es: "Por lo mismo, cambiar el orden de los esquemas de un dataset o activar ",
        }),
        new InlineCode("possibleNull"),
        new Text({
          en: " for a field does not change the values of the others. There is one exception: a ",
          es: " en un campo no cambia los valores de los demás. Hay una excepción: un ",
        }),
        new InlineCode("ref"),
        new Text({
          en: " picks among the documents of the schema it points to, so changing that schema's ",
          es: " elige entre los documentos del esquema al que apunta, así que si cambias el ",
        }),
        new InlineCode("documents"),
        new Text({
          en: " changes which one it picks.",
          es: " de ese esquema, cambia el documento que elige.",
        }),
      ]),
      SEEDED_MODULES,
      new Paragraph([
        new Text({
          en: "Field functions, and the callbacks of ",
          es: "Las funciones de campo y los callbacks de ",
        }),
        new InlineCode("possibleNull"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("isArray"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("probability.chance"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("pick.count"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("ref.where"),
        new Text({ en: ", now receive ", es: " reciben ahora " }),
        new InlineCode("modules"),
        new Text({ en: " in their props. Those ", es: " en sus props. Esos " }),
        new InlineCode("modules"),
        new Text({
          en: " draw from the seed of the generation in course. The global ",
          es: " sacan sus valores de la semilla de la generación en curso. El ",
        }),
        new InlineCode("modules"),
        new Text({
          en: " is seeded too while your function runs, but only until the first ",
          es: " global también se siembra mientras se ejecuta tu función, pero solo hasta el primer ",
        }),
        new InlineCode("await"),
        new Text({ en: ": after an ", es: ": después de un " }),
        new InlineCode("await"),
        new Text({
          en: ", another generation may be using it. In an async function, use the one from the props:",
          es: ", otra generación puede estar usándolo. En una función asíncrona, usa el de las props:",
        }),
      ]),
      PROPS_MODULES_EXAMPLE,
      new Paragraph([
        new Text({
          en: "To generate single values outside a schema, ",
          es: "Para generar valores sueltos fuera de un esquema, ",
        }),
        new InlineCode("chaca.seeded({ seed })"),
        new Text({
          en: " returns an isolated instance where everything is reproducible, ",
          es: " devuelve una instancia aislada en la que todo es reproducible, ",
        }),
        new InlineCode("modules"),
        new Text({ en: " included:", es: " incluido:" }),
      ]),
      SEEDED_INSTANCE_EXAMPLE,
      new Paragraph([
        new Text({
          en: "To make identifiers reproducible too, ",
          es: "Para que los identificadores también se puedan reproducir, ",
        }),
        new InlineCode("id.ulid"),
        new Text({ en: " and ", es: " e " }),
        new InlineCode("id.cuid"),
        new Text({ en: " now take a ", es: " aceptan ahora un " }),
        new InlineCode("refDate"),
        new Text({
          en: " that fixes their time part. Chaca also no longer depends on the ",
          es: " que fija su parte de tiempo. Además, Chaca ya no depende de los paquetes ",
        }),
        new InlineCode("ulid"),
        new Text({ en: " and ", es: " ni " }),
        new InlineCode("@paralleldrive/cuid2"),
        new Text({
          en: " packages: it builds both ids itself, with the same algorithm and the same format. The ",
          es: ": genera los dos ids con el mismo algoritmo y el mismo formato. El paquete ",
        }),
        new InlineCode("ulid"),
        new Text({
          en: " package looked for a crypto source as soon as it was imported, and that could fail in runtimes with neither ",
          es: " buscaba una fuente criptográfica en cuanto se importaba, y en entornos sin ",
        }),
        new InlineCode("window"),
        new Text({ en: " nor ", es: " ni " }),
        new InlineCode("require"),
        new Text({ en: ".", es: " esa búsqueda podía fallar." }),
      ]),
      new Information({
        type: InformationType.Warning,
        title: { en: "where it stops", es: "hasta dónde llega" },
        blocks: [
          new Paragraph([
            new Text({
              en: "Reproducibility holds within the same version of Chaca: a new version may change the values a seed gives. Anything that reads the clock still changes between runs: the default ",
              es: "La reproducibilidad se garantiza dentro de una misma versión de Chaca: una versión nueva puede cambiar los valores que da una semilla. Lo que lee el reloj sigue cambiando entre ejecuciones: el ",
            }),
            new InlineCode("refDate"),
            new Text({ en: " of the ", es: " por defecto del módulo " }),
            new InlineCode("date"),
            new Text({ en: " module, ", es: ", " }),
            new InlineCode("date.birthdate"),
            new Text({ en: ", ", es: ", " }),
            new InlineCode("vehicle.vin()"),
            new Text({ en: " without ", es: " sin " }),
            new InlineCode("year"),
            new Text({ en: ", and ", es: ", e " }),
            new InlineCode("id.ulid()"),
            new Text({ en: " and ", es: " e " }),
            new InlineCode("id.cuid()"),
            new Text({ en: " without ", es: " sin " }),
            new InlineCode("refDate"),
            new Text({ en: ".", es: "." }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({ en: "The ", es: "La página " }),
        new PageLink({ target: () => SEED, text: [new Text({ en: "Seed", es: "Semilla" })] }),
        new Text({
          en: " page of the documentation covers all of this with more examples, the CLI and the API included.",
          es: " de la documentación cuenta todo esto con más ejemplos, el CLI y la API incluidos.",
        }),
      ]),
      LOCALES,
      new Paragraph([
        new Text({
          en: "Up to 2.x, Spanish shipped inside the library and only 10 methods spoke it. From 3.0.0, a language is an object (",
          es: "Hasta la 2.x, el español venía dentro de la librería y solo lo hablaban 10 métodos. Desde la 3.0.0, un idioma es un objeto (",
        }),
        new InlineCode("LocaleDefinition"),
        new Text({ en: ") that you register with ", es: ") que registras con " }),
        new InlineCode("modules.registerLocale"),
        new Text({
          en: ". Each language has its own entry point, ",
          es: ". Cada idioma tiene su propio punto de entrada, ",
        }),
        new InlineCode("chaca/locale/<code>"),
        new Text({
          en: ", so your bundle only includes the languages you import. English is always registered:",
          es: ", así que tu bundle solo incluye los idiomas que importas. El inglés viene siempre registrado:",
        }),
      ]),
      LOCALE_EXAMPLE,
      new Paragraph([
        new Text({
          en: "Asking for a language nobody registered does not throw: the method returns the English value. That is how Spanish already behaved before languages became a registry, and now it applies to any language code.",
          es: "Pedir un idioma que nadie registró no lanza un error: el método devuelve el valor en inglés. Así funcionaba ya el español antes de que los idiomas fueran un registro, y ahora vale para cualquier código de idioma.",
        }),
      ]),
      new Paragraph([
        new InlineCode("language"),
        new Text({
          en: " went from 10 methods to 40: besides ",
          es: " pasó de 10 métodos a 40: además de ",
        }),
        new InlineCode("word.*"),
        new Text({ en: " and the names in ", es: " y de los nombres de " }),
        new InlineCode("person"),
        new Text({
          en: ", it is now taken by the months and weekdays of ",
          es: ", ahora lo aceptan los meses y días de ",
        }),
        new InlineCode("date"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("timeAgo"),
        new Text({
          en: ", the countries and directions of ",
          es: ", los países y las direcciones de ",
        }),
        new InlineCode("address"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("color.human"),
        new Text({ en: ", several methods of ", es: ", varios métodos de " }),
        new InlineCode("finance"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("person"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("science"),
        new Text({ en: ", the types of ", es: ", los tipos de " }),
        new InlineCode("vehicle"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("animal"),
        new Text({ en: ", and all 7 ", es: ", y los 7 métodos de " }),
        new InlineCode("lorem"),
        new Text({
          en: " methods. And Spanish is complete: every closed category (months, countries, currencies, zodiac signs, elements, units) covers the same as English, and every open category (nouns, verbs, given names, last names) reaches the same minimum.",
          es: ". Y el español está completo: cada categoría cerrada (meses, países, monedas, signos del zodiaco, elementos, unidades) cubre lo mismo que el inglés, y cada categoría abierta (sustantivos, verbos, nombres, apellidos) llega al mismo mínimo.",
        }),
      ]),
      DISTRIBUTION,
      new Paragraph([
        new Text({
          en: "Until 2.3, a number came out uniform unless you wrote the maths yourself. Real data rarely is: most orders are small and a few are huge, a cart holds three items on average and never minus one, and most parcels arrive on the first day. 2.4.0 adds ",
          es: "Hasta la 2.3, un número salía uniforme salvo que escribieras tú las cuentas. Los datos reales casi nunca lo son: la mayoría de los pedidos son pequeños y unos pocos enormes, un carrito lleva tres artículos de media y nunca menos uno, y la mayoría de los paquetes llegan el primer día. La 2.4.0 añade ",
        }),
        new InlineCode("modules.distribution"),
        new Text({ en: " with eight of them: ", es: " con ocho: " }),
        new InlineCode("uniform"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("normal"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("logNormal"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("exponential"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("pareto"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("poisson"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("geometric"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("binomial"),
        new Text({ en: ":", es: ":" }),
      ]),
      DISTRIBUTION_EXAMPLE,
      new Paragraph([
        new Text({
          en: "With 10,000 of those orders and a seed, the median total comes out at about 20 (e³), with a tail that reaches beyond 180; carts hold 3 items on average and never fewer than 0; and the delivery days start at 1, which is the most frequent value. A parameter out of range throws a ",
          es: "Con 10 000 de esos pedidos y una semilla, la mediana del total sale en torno a 20 (e³), con una cola que pasa de 180; los carritos llevan 3 artículos de media y nunca menos de 0; y los días de entrega empiezan en 1, que es el valor más frecuente. Un parámetro fuera de rango lanza un ",
        }),
        new InlineCode("ChacaError"),
        new Text({ en: " that names it.", es: " que lo nombra." }),
      ]),
      new Paragraph([
        new Text({ en: "2.4.0 also exposes ", es: "La 2.4.0 también expone " }),
        new InlineCode("chaca.utils.next()"),
        new Text({
          en: ": a number in [0, 1) from the same source every module draws from. Use it instead of ",
          es: ": un número en [0, 1) de la misma fuente de la que sacan sus valores todos los módulos. Úsalo en lugar de ",
        }),
        new InlineCode("Math.random()"),
        new Text({
          en: " in your own field functions; since 3.0.1, the ",
          es: " en tus propias funciones de campo; desde la 3.0.1, el ",
        }),
        new InlineCode("utils"),
        new Text({ en: " of ", es: " de " }),
        new InlineCode("chaca.seeded({ seed })"),
        new Text({
          en: " gives the same numbers for the same seed.",
          es: " da los mismos números para la misma semilla.",
        }),
      ]),
      FIXES,
      FIXES_LIST,
      UPGRADE,
      new Information({
        type: InformationType.Warning,
        title: { en: "before you upgrade", es: "antes de actualizar" },
        blocks: [
          new Paragraph([
            new Text({
              en: "If you only create schemas and datasets through the public API, the first item on the list is the one most likely to affect you.",
              es: "Si solo usas la API pública para crear esquemas y datasets, lo que más probablemente te afecte es el primer punto de la lista.",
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

export const RELEASE_3_0_POST = new Release30Post({
  id: "chaca-3-0",
  date: new Date(2026, 11, 4),
  time: 6,
  title: {
    en: "Chaca 3: the same data every time you ask for it",
    es: "Chaca 3: los mismos datos cada vez que los pides",
  },
  image: "/images/blog/release-3-0.webp",
  authorName: "Héctor Gómez",
  description: {
    en: "With Chaca 3.0.1, a seed makes a schema, a dataset or an export give the same data every time, and adding a field leaves the values of the others where they were. 3.0.0 turned languages into something you register: Spanish is complete, and 40 methods take language. 2.4.0, released without an announcement, added statistical distributions and fixed small chances in probability. Chaca 3 also drops utils.sumDateRange and changes a few things worth checking before you upgrade.",
    es: "Con Chaca 3.0.1, una semilla hace que un esquema, un dataset o una exportación den siempre los mismos datos, y añadir un campo no cambia los valores de los demás. La 3.0.0 convirtió los idiomas en algo que se registra: el español está completo y 40 métodos aceptan language. La 2.4.0, que salió sin anunciarse, añadió distribuciones estadísticas y arregló las probabilidades pequeñas. Chaca 3 también quita utils.sumDateRange y trae cambios que hay que revisar antes de actualizar.",
  },
})

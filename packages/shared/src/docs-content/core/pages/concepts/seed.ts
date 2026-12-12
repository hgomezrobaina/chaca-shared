import { DocPage } from "../../base/doc-page"
import {
  BulletList,
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  ListEntry,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { LIBRARY_EXAMPLE_BLOCK } from "./seed/library-example"
import { SEEDED_EXAMPLE_BLOCK } from "./seed/seeded-example"
import { CUSTOM_EXAMPLE_BLOCK } from "./seed/custom-example"
import { CLI_EXAMPLE_BLOCK } from "./seed/cli-example"
import { API_EXAMPLE_BLOCK } from "./seed/api-example"
import { SCHEMA } from "./schema"
import { DATASET } from "./dataset"

export const USING_SEED = new Heading({
  level: HeadingLevel.Two,
  id: "using-a-seed",
  title: { es: "Usar una semilla", en: "Using a seed" },
})
export const SEEDED_INSTANCE = new Heading({
  level: HeadingLevel.Two,
  id: "seeded-instance",
  title: { es: "Una instancia con semilla", en: "A seeded instance" },
})
export const CUSTOM_FIELDS = new Heading({
  level: HeadingLevel.Two,
  id: "custom-fields",
  title: { es: "Campos custom", en: "Custom fields" },
})
export const CLI_AND_API = new Heading({
  level: HeadingLevel.Two,
  id: "cli-and-api",
  title: { es: "Línea de comandos y API REST", en: "Command line and REST API" },
})
export const LIMITS = new Heading({
  level: HeadingLevel.Two,
  id: "limits",
  title: { es: "Límites", en: "Limits" },
})

export class SeedPage extends DocPage {
  constructor() {
    super({
      slug: "seed",
      title: { en: "Seed", es: "Semilla" },
      description: {
        es: "Aprende a generar datos reproducibles: con la misma semilla, el mismo schema y la misma cantidad obtienes siempre los mismos datos",
        en: "Learn how to generate reproducible data: the same seed, schema and count always give the same data",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Una semilla es un número entero que hace reproducible la generación: con la misma semilla, el mismo ",
          en: "A seed is an integer that makes the generation reproducible: with the same seed, the same ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " y la misma cantidad de documentos se obtienen siempre los mismos datos. Sin semilla todo funciona como siempre y los datos son impredecibles.",
          en: " and the same count of documents you always get the same data. Without a seed everything works as before and the data is unpredictable.",
        }),
      ]),
      USING_SEED,
      new Paragraph([
        new Text({
          es: "Se pasa en la configuración de cada operación de un ",
          en: "It is passed in the configuration of every operation of a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " y de un ", en: " and a " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: ": generar, transformar y exportar. Una semilla que no sea un entero seguro lanza un ",
          en: ": generate, transform and export. A seed that is not a safe integer throws an ",
        }),
        new InlineCode("InvalidSeedError"),
        new Text({ es: ".", en: "." }),
      ]),
      LIBRARY_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({
          es: "Cada campo toma su propio flujo de números a partir de la semilla, el nombre del schema y la ruta del campo. Por eso añadir un campo, reordenar los schemas o activar ",
          en: "Each field takes its own stream of numbers from the seed, the schema name and the field route. That is why adding a field, reordering the schemas or turning on ",
        }),
        new InlineCode("possibleNull"),
        new Text({
          es: " no cambia los valores de los campos que ya existían.",
          en: " does not change the values of the fields that were already there.",
        }),
      ]),
      SEEDED_INSTANCE,
      new Paragraph([
        new Text({ es: "Con ", en: "With " }),
        new InlineCode("chaca.seeded({ seed })"),
        new Text({
          es: " se obtiene una instancia aislada en la que todo lo que se genera es reproducible, también los ",
          en: " you get an isolated instance where everything generated is reproducible, also the ",
        }),
        new InlineCode("modules"),
        new Text({
          es: " que se llaman fuera de un schema. Conserva los locales registrados hasta el momento en que se crea.",
          en: " called outside a schema. It keeps the locales registered up to the moment it is created.",
        }),
      ]),
      SEEDED_EXAMPLE_BLOCK,
      CUSTOM_FIELDS,
      new Paragraph([
        new Text({
          es: "Dentro de una función de campo (y de las funciones de ",
          en: "Inside a field function (and the functions of ",
        }),
        new InlineCode("possibleNull"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("isArray"),
        new Text({ es: ", el ", en: ", the " }),
        new InlineCode("chance"),
        new Text({ es: " de probability, el ", en: " of probability, the " }),
        new InlineCode("count"),
        new Text({ es: " de pick y el ", en: " of pick and the " }),
        new InlineCode("where"),
        new Text({ es: " de ref) usa el ", en: " of ref) use the " }),
        new InlineCode("modules"),
        new Text({
          es: " que recibe en sus props: sigue siendo reproducible después de un ",
          en: " it receives in its props: it stays reproducible after an ",
        }),
        new InlineCode("await"),
        new Text({
          es: ". El ",
          en: ". The global ",
        }),
        new InlineCode("modules"),
        new Text({
          es: " global solo es reproducible antes del primer ",
          en: " is only reproducible before the first ",
        }),
        new InlineCode("await"),
        new Text({ es: " de la función.", en: " of the function." }),
      ]),
      CUSTOM_EXAMPLE_BLOCK,
      CLI_AND_API,
      new Paragraph([
        new Text({
          es: "La línea de comandos acepta ",
          en: "The command line accepts ",
        }),
        new InlineCode("--seed"),
        new Text({
          es: " en todos los formatos. En la API REST la semilla es el campo opcional ",
          en: " in every format. In the REST API the seed is the optional ",
        }),
        new InlineCode("seed"),
        new Text({
          es: " del cuerpo de las rutas de generación; en las rutas de transformación va dentro de ",
          en: " field of the body of the generation routes; in the transform routes it goes inside ",
        }),
        new InlineCode("generation"),
        new Text({
          es: " (",
          en: " (",
        }),
        new InlineCode("generation.seed"),
        new Text({
          es: ").",
          en: ").",
        }),
      ]),
      CLI_EXAMPLE_BLOCK,
      API_EXAMPLE_BLOCK,
      LIMITS,
      new Information({
        type: InformationType.Warning,
        title: { es: "Misma versión", en: "Same version" },
        blocks: [
          new Paragraph([
            new Text({
              es: "La reproducibilidad es entre ejecuciones de la misma versión de chaca: una versión nueva puede cambiar la secuencia que da una semilla.",
              en: "Reproducibility holds between runs of the same chaca version: a new version may change the sequence a seed gives.",
            }),
          ]),
        ],
      }),
      new BulletList([
        new ListEntry({
          nodes: [
            new Text({
              es: "Lo que depende del reloj sigue variando: la fecha de referencia por defecto de los módulos de fechas y el año actual de los vehículos.",
              en: "Anything that depends on the clock keeps varying: the default reference date of the date modules and the current year of the vehicles.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("id.ulid()"),
            new Text({ es: " sin ", en: " without " }),
            new InlineCode("refDate"),
            new Text({
              es: " varía en su prefijo temporal, e ",
              en: " varies in its time prefix, and ",
            }),
            new InlineCode("id.cuid()"),
            new Text({ es: " sin ", en: " without " }),
            new InlineCode("refDate"),
            new Text({
              es: " cambia entero, porque mezcla la hora en el hash del id. Pásales un ",
              en: " changes entirely, because it mixes the time into the hash of the id. Pass them a ",
            }),
            new InlineCode("refDate"),
            new Text({
              es: " para que todo el valor sea reproducible.",
              en: " so the whole value is reproducible.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "Un campo ",
              en: "A ",
            }),
            new InlineCode("ref"),
            new Text({
              es: " elige entre los documentos del schema al que apunta: si cambias cuántos documentos genera ese schema, el valor del ",
              en: " field picks among the documents of the schema it points to: if you change how many documents that schema generates, the value of the ",
            }),
            new InlineCode("ref"),
            new Text({ es: " puede cambiar.", en: " may change." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "El código que escribes dentro de una función de campo y usa su propio generador aleatorio (por ejemplo ",
              en: "Code you write inside a field function that uses its own random generator (for example ",
            }),
            new InlineCode("Math.random()"),
            new Text({ es: ") no es reproducible.", en: ") is not reproducible." }),
          ],
        }),
      ]),
    ])
  }
}

export const SEED = new SeedPage()

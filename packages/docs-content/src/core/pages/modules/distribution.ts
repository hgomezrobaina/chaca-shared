import {
  DocBlock,
  DocContent,
  Heading,
  HeadingLevel,
  Paragraph,
  Param,
  Text,
} from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { UNIFORM_CODE, UNIFORM_PARAMS } from "./distribution/domain/uniform"
import { NORMAL_CODE, NORMAL_PARAMS } from "./distribution/domain/normal"
import { LOG_NORMAL_CODE, LOG_NORMAL_PARAMS } from "./distribution/domain/log-normal"
import { EXPONENTIAL_CODE, EXPONENTIAL_PARAMS } from "./distribution/domain/exponential"
import { PARETO_CODE, PARETO_PARAMS } from "./distribution/domain/pareto"
import { POISSON_CODE, POISSON_PARAMS } from "./distribution/domain/poisson"
import { GEOMETRIC_CODE, GEOMETRIC_PARAMS } from "./distribution/domain/geometric"
import { BINOMIAL_CODE, BINOMIAL_PARAMS } from "./distribution/domain/binomial"

export const UNIFORM = new Heading({
  level: HeadingLevel.Two,
  id: "uniform",
  title: { en: "uniform", es: "uniform" },
  code: true,
})

export const NORMAL = new Heading({
  level: HeadingLevel.Two,
  id: "normal",
  title: { en: "normal", es: "normal" },
  code: true,
})

export const LOG_NORMAL = new Heading({
  level: HeadingLevel.Two,
  id: "log_normal",
  title: { en: "logNormal", es: "logNormal" },
  code: true,
})

export const EXPONENTIAL = new Heading({
  level: HeadingLevel.Two,
  id: "exponential",
  title: { en: "exponential", es: "exponential" },
  code: true,
})

export const PARETO = new Heading({
  level: HeadingLevel.Two,
  id: "pareto",
  title: { en: "pareto", es: "pareto" },
  code: true,
})

export const POISSON = new Heading({
  level: HeadingLevel.Two,
  id: "poisson",
  title: { en: "poisson", es: "poisson" },
  code: true,
})

export const GEOMETRIC = new Heading({
  level: HeadingLevel.Two,
  id: "geometric",
  title: { en: "geometric", es: "geometric" },
  code: true,
})

export const BINOMIAL = new Heading({
  level: HeadingLevel.Two,
  id: "binomial",
  title: { en: "binomial", es: "binomial" },
  code: true,
})

interface MethodWithIntroProps {
  heading: Heading
  intro: { es: string; en: string }
  code: string
  params: Param[]
}

export class DistributionPage extends ModulePage {
  constructor() {
    super({
      slug: "distribution",
      apiId: "distribution",
      title: { en: "Distribution", es: "Distribution" },
    })
  }

  /**
   * Igual que `this.method()`, pero con un párrafo de "para qué sirve" entre
   * el encabezado y la tabla de parámetros: una distribución, a diferencia
   * del resto de módulos, no se entiende solo por su firma.
   */
  private methodWithIntro({ heading, intro, code, params }: MethodWithIntroProps): DocBlock[] {
    const blocks = this.method({ heading: heading, code: code, params: params })

    blocks.splice(1, 0, new Paragraph([new Text(intro)]))

    return blocks
  }

  content(): DocContent {
    return new DocContent([
      ...this.methodWithIntro({
        heading: UNIFORM,
        intro: {
          es: "Para un valor al azar donde cualquier número del rango es igual de probable — por ejemplo, un descuento promocional entre un mínimo y un máximo.",
          en: "For a random value where every number in the range is equally likely — for example, a promotional discount between a minimum and a maximum.",
        },
        code: UNIFORM_CODE,
        params: UNIFORM_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: NORMAL,
        intro: {
          es: "Para valores que se agrupan alrededor de un promedio, con menos casos cuanto más se alejan de él — por ejemplo, la edad de los clientes de una tienda.",
          en: "For values that cluster around an average, with fewer cases the further they are from it — for example, the age of a store's customers.",
        },
        code: NORMAL_CODE,
        params: NORMAL_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: LOG_NORMAL,
        intro: {
          es: "Para valores que nunca son negativos y tienen una cola larga hacia arriba — por ejemplo, los importes de una compra, donde la mayoría son bajos pero unos pocos son muy altos.",
          en: "For values that are never negative and have a long tail toward high values — for example, purchase amounts, where most are low but a few are very high.",
        },
        code: LOG_NORMAL_CODE,
        params: LOG_NORMAL_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: EXPONENTIAL,
        intro: {
          es: "Para el tiempo que pasa entre dos eventos que ocurren a una tasa constante — por ejemplo, los minutos entre dos pedidos.",
          en: "For the time between two events that occur at a constant rate — for example, the minutes between two orders.",
        },
        code: EXPONENTIAL_CODE,
        params: EXPONENTIAL_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: PARETO,
        intro: {
          es: "Para valores donde una minoría concentra la mayor parte del total — por ejemplo, las ventas por producto, donde unos pocos productos explican la mayoría de las ventas.",
          en: "For values where a minority accounts for most of the total — for example, sales per product, where a handful of products explain most of the sales.",
        },
        code: PARETO_CODE,
        params: PARETO_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: POISSON,
        intro: {
          es: "Para contar cuántas veces ocurre algo en un intervalo fijo, conocido su promedio — por ejemplo, las unidades que trae cada pedido.",
          en: "For counting how many times something happens in a fixed interval, given its average — for example, the number of units in each order.",
        },
        code: POISSON_CODE,
        params: POISSON_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: GEOMETRIC,
        intro: {
          es: "Para contar cuántos intentos hacen falta hasta el primer éxito — por ejemplo, cuántas veces se reintenta un pago hasta que se aprueba.",
          en: "For counting how many attempts it takes to get the first success — for example, how many times a payment is retried until it's approved.",
        },
        code: GEOMETRIC_CODE,
        params: GEOMETRIC_PARAMS,
      }),

      ...this.methodWithIntro({
        heading: BINOMIAL,
        intro: {
          es: "Para contar cuántos éxitos salen en un número fijo de intentos independientes, todos con la misma probabilidad — por ejemplo, cuántas llamadas de un lote de intentos de venta terminan en una conversión.",
          en: "For counting how many successes come out of a fixed number of independent trials, all with the same probability — for example, how many calls out of a batch of sales attempts end in a conversion.",
        },
        code: BINOMIAL_CODE,
        params: BINOMIAL_PARAMS,
      }),
    ])
  }
}

export const DISTRIBUTION = new DistributionPage()

import { JSON_URL } from "./overview/domain/routes"
import { DocPage } from "../../base/doc-page"
import {
  BulletList,
  DocContent,
  ExternalUrl,
  Heading,
  HeadingLevel,
  InlineCode,
  ListEntry,
  Paragraph,
  Text,
} from "../../../../content-model"
import { CODES_TABLE_BLOCK } from "./overview/codes-table"
import { ERROR_BLOCK } from "./overview/error"
import { FEATURES_BLOCK } from "./overview/features"

export const WHAT_API = new Heading({
  level: HeadingLevel.Two,
  id: "what-is-api",
  title: { es: "¿Qué es una API REST?", en: "What is a REST API?" },
})
export const WHY_USE = new Heading({
  level: HeadingLevel.Two,
  id: "why-use",
  title: { es: "¿Por qué deberías utilizar la API REST?", en: "Why should you use our REST API?" },
})
export const RATE_LIMIT = new Heading({
  level: HeadingLevel.Two,
  id: "rate-limit",
  title: { es: "Límite de peticiones", en: "Request limit" },
})
export const WHY_RATE_LIMIT = new Heading({
  level: HeadingLevel.Two,
  id: "why-rate-limit",
  title: { es: "¿Por qué existe un límite de peticiones?", en: "Why a request limit?" },
})
export const ERROR_MESSAGE = new Heading({
  level: HeadingLevel.Two,
  id: "error-messages",
  title: { es: "Mensajes de error", en: "Error messages" },
})
export const RESPONSE_CODES = new Heading({
  level: HeadingLevel.Two,
  id: "response-codes",
  title: { es: "Códigos de respuesta", en: "Response codes" },
})

export class OverviewPage extends DocPage {
  constructor() {
    super({
      slug: "overview",
      title: { en: "Overview", es: "Introducción" },
      description: {
        es: "Aprende sobre nuestra API REST y las rutas definidas para poder crear y transformar schemas y datasets solamente con una llamada HTTP sin necesidad de utilizar la librería de Chaca",
        en: "Learn about our REST API and the defined routes to be able to create and transform schemas and datasets with just one HTTP call without having to use the Chaca library.",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Nuestra API está creada a partir de REST, con URLs orientadas a los recursos a obtener, usa respuestas HTTP estandarizadas y devuelve respuestas en formato ",
          en: "Our API is built on REST, with URLs oriented to the resources to be obtained, it uses standardized HTTP responses and returns ",
        }),
        new ExternalUrl({ url: JSON_URL, text: { es: "JSON", en: "JSON" } }),
        new Text({ es: ".", en: " format responses." }),
      ]),
      new Paragraph([
        new Text({
          es: "Con nuestra API REST se puede explotar las siguientes funcionalidades expuestas en la librería solamente con una llamada HTTP desde una aplicación web:",
          en: "With our REST API you can exploit the following functionalities exposed in the library with just one HTTP call from a web application:",
        }),
      ]),
      FEATURES_BLOCK,
      WHAT_API,
      new Paragraph([
        new Text({
          es: "API representa una abreviatura de Application Programming Interface. Una API constituye una serie de reglas que permite a los programas comunicarse entre sí, exponiendo funcionalidades y datos de forma consistente a través del Internet.",
          en: "API stands for Application Programming Interface. An API is a set of rules that allows programs to communicate with each other, exposing functionality and data consistently across the Internet.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Por otro lado, REST representa una abreviatura de Representational State Transfer. Esto es un patrón arquitectónico que describe cómo sistemas distribuidos pueden exportar interfaces consistentes. Cuando las personas utilizan el término API REST, suelen referirse a una API accesible mediante el protocolo HTTP con unas URLs predefinidas.",
          en: "On the other hand, REST stands for Representational State Transfer. This is an architectural pattern that describes how distributed systems can export consistent interfaces. When people use the term REST API, they usually mean an API that is accessible via the HTTP protocol with predefined URLs.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Estas URLs representan varios recursos, información o contenido que puede ser devuelto en formato JSON, HTML, archivo de audio o imagen. Estos recursos poseen en su mayoría varios métodos de acceso HTTP como: ",
          en: "These URLs represent various resources, information or content that can be returned in JSON, HTML, audio file or image format. These resources mostly have several HTTP access methods such as: ",
        }),
        new InlineCode("GET"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("POST"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("PUT"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("DELETE"),
        new Text({ es: ".", en: "." }),
      ]),
      WHY_USE,
      new Paragraph([
        new Text({
          es: "La API REST de Chaca puede ser de gran utilidad en los siguientes escenarios:",
          en: "Chaca's REST API can be very useful in the following scenarios:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new Text({
              es: "No te encuentras desarrollando en un entorno Javascript que permita utilizar la librería.",
              en: "You are not working with a Javascript environment that allows you to use the library.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "No deseas descargar una dependencia que pueda comprometer el tamaño de tu aplicación web.",
              en: "You do not want to download a dependency that may compromise the size of your web application.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "Deseas simular las peticiones de datos con llamadas HTTP en caso de no tener un backend terminado.",
              en: "You want to simulate data requests with HTTP calls in case you do not have a finished backend.",
            }),
          ],
        }),
      ]),
      RATE_LIMIT,
      new Paragraph([
        new Text({
          es: "La cantidad de peticiones HTTP que puede realizar un usuario posee un valor máximo que no puede ser superado durante un período de tiempo. Cuando se excede este límite, la petición a la API falla y devuelve un código de estado ",
          en: "The number of HTTP requests that a user can make has a maximum value that cannot be exceeded during a period of time. When this limit is exceeded, the request to the API fails and returns a status code ",
        }),
        new InlineCode("429"),
        new Text({
          es: ". Este código indica que el usuario ha realizado demasiadas peticiones en un período de tiempo. Este límite es aplicado según la dirección IP del cliente.",
          en: ". This code indicates that the user has made too many requests on a time period. This limit is applied based on the client's IP address.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "El límite de peticiones está definido en ",
          en: "The request limit is set to ",
        }),
        new InlineCode("1000"),
        new Text({ es: " peticiones por hora.", en: " requests per hour." }),
      ]),
      WHY_RATE_LIMIT,
      new Paragraph([
        new Text({
          es: "El límite de peticiones es necesario para prevenir que la aplicación se vea sobrecargada por una cantidad grande de peticiones. Esto puede deberse a un ataque de hacking, sobreuso de la API por un bot, o un bug en el código.",
          en: "The request limit is necessary to prevent the application from being overwhelmed by a large amount of requests. This can be due to a hacking attack, overuse of the API by a bot, or a bug in the code.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Imponer un límite de peticiones permite evitar los siguientes ataques:",
          en: "Imposing a request limit helps prevent the following attacks:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [new Text({ es: "Ataque de fuerza bruta.", en: "Brute force attack." })],
        }),
        new ListEntry({ nodes: [new Text({ es: "Ataque DDOS.", en: "DDOS attack." })] }),
        new ListEntry({ nodes: [new Text({ es: "Web scraping.", en: "Web scraping." })] }),
      ]),
      ERROR_MESSAGE,
      new Paragraph([
        new Text({
          es: "Si un error ocurre en alguno de los procesos la respuesta a la petición HTTP tendrá la siguiente estructura.",
          en: "If an error occurs in any of the processes the response to the HTTP request will have the following structure.",
        }),
      ]),
      ERROR_BLOCK,
      RESPONSE_CODES,
      new Paragraph([
        new Text({ es: "De forma general, los códigos en el rango ", en: "In general, codes on " }),
        new InlineCode("2xx"),
        new Text({
          es: " indican una respuesta exitosa. Los códigos en el rango ",
          en: " range indicate a successful response. Codes on ",
        }),
        new InlineCode("4xx"),
        new Text({
          es: " indican la ocurrencia de un error debido a los parámetros requeridos.",
          en: " range indicate the occurrence of an error due to required parameters.",
        }),
      ]),
      CODES_TABLE_BLOCK,
    ])
  }
}

export const API_OVERVIEW = new OverviewPage()

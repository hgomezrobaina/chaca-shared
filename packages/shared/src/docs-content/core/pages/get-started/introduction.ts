import {
  Bold,
  BulletList,
  CHACA_LINKS,
  DocContent,
  DocImage,
  ExternalUrl,
  Figure,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  ListEntry,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DocContext } from "../../base/doc-context"
import { DocPage } from "../../base/doc-page"
import { BENCHMARKS } from "./benchmarks"
import { INSTALL_COMMANDS_BLOCK } from "./install-commands"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { ADDRESS } from "../modules/modules-section"
import { API_OVERVIEW } from "../api/overview"
import { DOCS_IMAGE } from "../../../constants/image"
import {
  FAKER_LINK,
  FALSO_LINK,
  LOREM_PICSUM_LINK,
  MOCKAROO_LINK,
  NODE_LINK,
  SHAZAM_LINK,
  UNPLASH_LINK,
} from "./introduction/domain/similar-links"

export const ABOUT = new Heading({
  level: HeadingLevel.Two,
  id: "about",
  title: { es: "Acerca de Chaca", en: "About Chaca" },
})
export const INSTALATION = new Heading({
  level: HeadingLevel.Two,
  id: "instalation",
  title: { es: "Instalación", en: "Installation" },
})
export const REQUIREMENTS = new Heading({
  level: HeadingLevel.Two,
  id: "requirements",
  title: { es: "Requisitos", en: "Requirements" },
})
export const COMMUNITY = new Heading({
  level: HeadingLevel.Two,
  id: "community",
  title: { es: "Comunidad", en: "Community" },
})

export class IntroductionPage extends DocPage {
  constructor() {
    super({
      slug: "introduction",
      title: { en: "Introduction", es: "Introducción" },
      description: {
        es: "Aprende a crear datos mock y exportarlos a cualquier formato de archivo con Chaca",
        en: "Learn how to create mock data and export it to any file format with Chaca",
      },
    })
  }

  content(context: DocContext): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Chaca es una pieza de software que permite crear y exportar grandes cantidades de mock data (información falsa pero realista) a través de ",
          en: "Chaca is a software tool that allows you to create and export large amounts of mock data (fake but realistic information) through ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " definidos y personalizados por el desarrollador a través de las siguientes herramientas:",
          en: " defined and customized by the developer using the following tools:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new Text({
              es: "Una librería para generar y exportar datos en proyectos ",
              en: "A library for generating and exporting data in ",
            }),
            new ExternalUrl({ url: NODE_LINK, text: { es: "Nodejs", en: "Node.js" } }),
            new Text({ es: "", en: " projects." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({ es: "Una ", en: "A " }),
            new PageLink({
              target: API_OVERVIEW,
              text: [new Text({ es: "REST API", en: "REST API" })],
            }),
            new Text({
              es: " para generar datos con peticiones HTTP simulando un backend real",
              en: " to generate data with HTTP requests, simulating a real backend.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new Text({
              es: "Una plataforma web para desarrolladores que de forma interactiva pueden definir ",
              en: "A web platform for developers to interactively define ",
            }),
            new PageLink({ target: DATASET, text: [new Text({ es: "datasets", en: "datasets" })] }),
            new Text({ es: "", en: "." }),
          ],
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Estas herramientas están soportadas por ",
          en: "These tools are supported by ",
        }),
        new PageLink({ target: ADDRESS, text: [new Text({ es: "módulos", en: "modules" })] }),
        new Text({
          es: " que permiten generar valores comúnmente utilizados en aplicaciones (email, contraseñas, colores, nombres de usuario, entre otros) a través de diferentes algoritmos.",
          en: " that can generate values commonly used in applications (emails, passwords, colors, usernames, and more) through various algorithms.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Estos datos generados pueden ser utilizados en:",
          en: "Generated data can be used in:",
        }),
      ]),
      new BulletList([
        new ListEntry({ nodes: [new Text({ es: "Tests unitarios", en: "Unit tests" })] }),
        new ListEntry({ nodes: [new Text({ es: "E2E tests", en: "E2E tests" })] }),
        new ListEntry({ nodes: [new Text({ es: "Construcción de demos", en: "Building demos" })] }),
      ]),
      ABOUT,
      new Paragraph([
        new Text({
          es: "En los últimos años las aplicaciones web han escalado en gran medida, haciendo que exista una alta dependencia entre los equipos a la hora de desarrollar, sobre todo por la necesidad de datos que deben ser transferidos entre componentes para un correcto funcionamiento.",
          en: "In recent years, web applications have grown significantly, creating a high level of dependency among teams during development — especially due to the need for data to be transferred between components for proper functionality.",
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.COMPONENT_DEPENDENCY) }),
      new Paragraph([
        new Text({
          es: "Para estos casos, simular la entrada de datos en un componente resulta una forma funcional de eliminar esta dependencia, esta técnica es popularmente conocida como ",
          en: "In these cases, simulating data input into a component is an effective way to remove this dependency. This technique is commonly known as ",
        }),
        new Bold([new Text({ es: "mocking", en: "mocking" })]),
        new Text({
          es: ", utilizada en su mayoría para realizar pruebas, construir aplicaciones de prueba o desarrollar sin la necesidad de un backend terminado.",
          en: ", mostly used for testing, building prototypes, or developing without a finished backend.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Para realizar esta técnica existen diferentes herramientas que implementan soluciones distintas pero cumplen con el mismo objetivo:",
          en: "There are different tools for performing this technique, each implementing distinct solutions but with the same goal:",
        }),
      ]),
      new BulletList([
        new ListEntry({
          nodes: [
            new ExternalUrl({ url: FAKER_LINK, text: { es: "Faker", en: "Faker" } }),
            new Text({ es: " o ", en: " or " }),
            new ExternalUrl({ url: FALSO_LINK, text: { es: "Falso", en: "Falso" } }),
            new Text({
              es: " como Nodejs SDKs para la creación de valores",
              en: " as Node.js SDKs for value creation.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new ExternalUrl({ url: MOCKAROO_LINK, text: { es: "Mockaroo", en: "Mockaroo" } }),
            new Text({
              es: " como plataforma web para generar datos",
              en: " as a web platform for generating data.",
            }),
          ],
        }),
        new ListEntry({
          nodes: [
            new ExternalUrl({ url: UNPLASH_LINK, text: { es: "Unsplash", en: "Unsplash" } }),
            new Text({ es: ", ", en: ", " }),
            new ExternalUrl({
              url: LOREM_PICSUM_LINK,
              text: { es: "Lorem Picsum", en: "Lorem Picsum" },
            }),
            new Text({ es: ", ", en: ", " }),
            new ExternalUrl({ url: SHAZAM_LINK, text: { es: "Shazam", en: "Shazam" } }),
            new Text({
              es: " como REST API públicas que brindan datos realistas de un sector específico",
              en: " as public REST APIs that provide realistic data for a specific domain.",
            }),
          ],
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Chaca constituye un software que unifica todo este tipo de herramientas permitiendo a su vez la creación de datos relacionales y exportarlos en diferentes formatos de archivo.",
          en: "Chaca brings all these types of tools together while also enabling the creation of relational data and exporting it in different file formats.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "Si quieres ver cómo se compara el rendimiento de Chaca frente a estas herramientas, consulta la página de ",
          en: "If you want to see how Chaca's performance compares against these tools, check out the ",
        }),
        new PageLink({
          target: BENCHMARKS,
          text: [new Text({ es: "benchmarks", en: "benchmarks page" })],
        }),
        new Text({ es: ".", en: "." }),
      ]),
      INSTALATION,
      new Paragraph([
        new Text({
          es: "Puedes añadir Chaca a tu proyecto Nodejs con un solo comando de consola con tu administrador de paquetes favorito.",
          en: "You can add Chaca to your Node.js project with a single console command using your preferred package manager.",
        }),
      ]),
      INSTALL_COMMANDS_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "Cuidado con las dependencias", en: "Be careful with dependencies" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si usas Chaca dentro de tu proyecto web es recomendable que lo tengas como una dependencia de desarrollo, ya que es un paquete pesado que puede provocar una ralentización en la carga de una web en producción.",
              en: "If you use Chaca in your web project, it is recommended to keep it as a development dependency, as it is a heavy package that could slow down loading times in production.",
            }),
          ]),
        ],
      }),
      REQUIREMENTS,
      new Paragraph([
        new Text({
          es: "Es necesario para la instalación una versión de ",
          en: "Installing requires a ",
        }),
        new ExternalUrl({ url: NODE_LINK, text: { es: "Nodejs", en: "Node.js" } }),
        new Text({
          es: " superior a la 16 en el sistema operativo",
          en: " version greater than 16 on your operating system.",
        }),
      ]),
      COMMUNITY,
      new Paragraph([
        new Text({
          es: "Si tienes alguna duda o necesitas ayuda, únete a la comunidad de ",
          en: "If you have any questions or need help, join the ",
        }),
        new ExternalUrl({ url: CHACA_LINKS.DISCORD, text: { es: "Discord", en: "Discord" } }),
        new Text({
          es: ", Github Discussion, o ponte en ",
          en: " community, participate in GitHub Discussions, or ",
        }),
        new PageLink({
          target: context.contactUs,
          text: [new Text({ es: "contacto", en: "contact" })],
        }),
        new Text({ es: " con nosotros", en: " us directly." }),
      ]),
    ])
  }
}

export const INTRODUCTION = new IntroductionPage()

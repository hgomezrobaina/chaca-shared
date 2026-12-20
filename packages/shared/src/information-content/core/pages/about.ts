import { CardGrid, ContentCard, ContentIcon, DocContent } from "../../../content-model"
import { section, text } from "../../helpers/blocks"
import { InformationPage } from "../information-page"

export const ABOUT_MISSION = section("mission", { en: "Our mission", es: "Nuestra misión" })
export const ABOUT_VALUES = section("values", {
  en: "What makes Chaca different",
  es: "Qué hace diferente a Chaca",
})

class AboutPage extends InformationPage {
  content(): DocContent {
    return new DocContent([
      ABOUT_MISSION,
      text({
        en: "Building software means constantly needing data that looks real but isn't. Too often that means writing throwaway scripts or copy-pasting brittle fixtures. Chaca exists to make that step effortless: describe the shape of your data once, and get as much of it as you need, whenever you need it — without leaving your browser.",
        es: "Construir software implica necesitar constantemente datos que parezcan reales pero no lo sean. Con demasiada frecuencia eso significa escribir scripts desechables o copiar y pegar fixtures frágiles. Chaca existe para que ese paso sea sencillo: describe la forma de tus datos una vez y obtén tantos como necesites, cuando los necesites, sin salir de tu navegador.",
      }),
      ABOUT_VALUES,
      new CardGrid({
        id: "about-values",
        cards: [
          new ContentCard({
            icon: ContentIcon.Tip,
            title: { en: "AI-assisted", es: "Asistido por IA" },
            description: {
              en: "Describe what you need in plain language and let AI scaffold schemas and data for you.",
              es: "Describe lo que necesitas en lenguaje natural y deja que la IA arme los esquemas y los datos por ti.",
            },
          }),
          new ContentCard({
            icon: ContentIcon.Schema,
            title: { en: "Realistic by default", es: "Realista por defecto" },
            description: {
              en: "Dozens of built-in modules — names, addresses, finance, internet, dates and more — produce believable values.",
              es: "Decenas de módulos integrados —nombres, direcciones, finanzas, internet, fechas y más— producen valores creíbles.",
            },
          }),
          new ContentCard({
            icon: ContentIcon.Share,
            title: { en: "Export anywhere", es: "Exporta a donde sea" },
            description: {
              en: "Download your data as JSON, CSV, TypeScript, JavaScript, Python, Java or SQL in one click.",
              es: "Descarga tus datos como JSON, CSV, TypeScript, JavaScript, Python, Java o SQL con un clic.",
            },
          }),
          new ContentCard({
            icon: ContentIcon.Lock,
            title: { en: "Your data, yours", es: "Tus datos, tuyos" },
            description: {
              en: "Chaca generates mock data — your schemas and the data you create stay under your control.",
              es: "Chaca genera datos de prueba: tus esquemas y los datos que creas permanecen bajo tu control.",
            },
          }),
          new ContentCard({
            icon: ContentIcon.Send,
            title: { en: "Fast", es: "Rápido" },
            description: {
              en: "Generate thousands of rows in seconds, right from the browser, with no setup.",
              es: "Genera miles de registros en segundos, directamente desde el navegador y sin configuración.",
            },
          }),
          new ContentCard({
            icon: ContentIcon.GitHub,
            title: { en: "Open source", es: "Código abierto" },
            description: {
              en: "Chaca is MIT-licensed and built in the open. Inspect it, use it, and contribute on GitHub.",
              es: "Chaca tiene licencia MIT y se construye en abierto. Inspecciónalo, úsalo y contribuye en GitHub.",
            },
          }),
        ],
      }),
    ])
  }
}

export const ABOUT_PAGE = new AboutPage({
  id: "about",
  redirect: "/about",
  eyebrow: { en: "About Chaca", es: "Acerca de Chaca" },
  title: { en: "About", es: "Acerca de" },
  description: {
    en: "Learn what Chaca is, why we built it, and the principles behind the online mock data generator.",
    es: "Conoce qué es Chaca, por qué lo creamos y los principios detrás del generador de datos de prueba en línea.",
  },
})

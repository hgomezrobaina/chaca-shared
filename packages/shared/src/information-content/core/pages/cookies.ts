import {
  DataTable,
  DocContent,
  ExternalUrl,
  PageLink,
  TableCell,
  Text,
} from "../../../content-model"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { PRIVACY_DOCUMENT } from "./privacy"

export const COOKIES_STORAGE = section("storage", {
  en: "What the website stores in your browser",
  es: "Qué guarda el sitio web en tu navegador",
})
export const COOKIES_THIRD_PARTIES = section("third-parties", {
  en: "Third parties",
  es: "Terceros",
})
export const COOKIES_MANAGE = section("manage", {
  en: "How to manage it",
  es: "Cómo gestionarlo",
})

interface StorageRow {
  key: string
  where: string
  purpose: { en: string; es: string }
  duration: { en: string; es: string }
  kind: { en: string; es: string }
}

const TECHNICAL = { en: "Technical", es: "Técnica" }
const PREFERENCES = { en: "Preferences", es: "Preferencias" }
const UNTIL_SIGN_OUT = { en: "Until you sign out", es: "Hasta cerrar sesión" }
const PERSISTENT = { en: "Persistent", es: "Persistente" }
const TAB = { en: "The tab", es: "La pestaña" }

const ROWS: StorageRow[] = [
  {
    key: "access_token",
    where: "localStorage",
    purpose: { en: "Session", es: "Sesión" },
    duration: UNTIL_SIGN_OUT,
    kind: TECHNICAL,
  },
  {
    key: "refresh_token",
    where: "localStorage",
    purpose: { en: "Renew the session", es: "Renovar la sesión" },
    duration: UNTIL_SIGN_OUT,
    kind: TECHNICAL,
  },
  {
    key: "chaca-theme-preference",
    where: "localStorage",
    purpose: { en: "Light or dark theme", es: "Tema claro u oscuro" },
    duration: PERSISTENT,
    kind: PREFERENCES,
  },
  {
    key: "current_dataset",
    where: "localStorage",
    purpose: { en: "Last dataset opened", es: "Último dataset abierto" },
    duration: PERSISTENT,
    kind: PREFERENCES,
  },
  {
    key: "chaca:post_auth_intent",
    where: "sessionStorage",
    purpose: {
      en: "Go back to checkout after signing in",
      es: "Volver al pago tras iniciar sesión",
    },
    duration: TAB,
    kind: TECHNICAL,
  },
  {
    key: "chaca:post_auth_return_path",
    where: "sessionStorage",
    purpose: {
      en: "Go back to the previous page after signing in",
      es: "Volver a la página anterior tras iniciar sesión",
    },
    duration: TAB,
    kind: TECHNICAL,
  },
  {
    key: "table-columns:<table>",
    where: "localStorage",
    purpose: {
      en: "Order and visible columns of a table",
      es: "Orden y columnas visibles de una tabla",
    },
    duration: PERSISTENT,
    kind: PREFERENCES,
  },
]

function cell(en: string, es: string): TableCell {
  return new TableCell([new Text({ en: en, es: es })])
}

class CookiesDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      mixed([
        new Text({
          en: "Chaca only stores what it needs to work and to remember your preferences. It does not use analytics or advertising cookies. This page completes the ",
          es: "Chaca solo guarda lo necesario para funcionar y para recordar tus preferencias. No usa cookies de analítica ni de publicidad. Esta página completa la ",
        }),
        new PageLink({ target: () => PRIVACY_DOCUMENT }),
        new Text({ en: ".", es: "." }),
      ]),
      COOKIES_STORAGE,
      new DataTable({
        id: "cookies-table",
        headers: [
          { en: "Name", es: "Nombre" },
          { en: "Where", es: "Dónde" },
          { en: "What for", es: "Para qué" },
          { en: "Duration", es: "Duración" },
          { en: "Type", es: "Tipo" },
        ],
        rows: [
          ...ROWS.map((row) => {
            return [
              new TableCell([new Text({ en: row.key, es: row.key })]),
              new TableCell([new Text({ en: row.where, es: row.where })]),
              cell(row.purpose.en, row.purpose.es),
              cell(row.duration.en, row.duration.es),
              cell(row.kind.en, row.kind.es),
            ]
          }),
          [
            cell("Stripe cookies", "Cookies de Stripe"),
            cell("checkout.stripe.com", "checkout.stripe.com"),
            cell("Payment and fraud prevention", "Pago y prevención del fraude"),
            cell("Those of Stripe", "Las de Stripe"),
            cell("Third party", "De terceros"),
          ],
        ],
      }),
      COOKIES_THIRD_PARTIES,
      mixed([
        new Text({
          en: "When you pay, you leave Chaca and go to the Stripe checkout, which sets its own cookies. See ",
          es: "Cuando pagas, sales de Chaca y vas al pago de Stripe, que pone sus propias cookies. Consulta ",
        }),
        new ExternalUrl({
          url: "https://stripe.com/legal/cookies-policy",
          text: { en: "Stripe's cookie policy", es: "la política de cookies de Stripe" },
        }),
        new Text({ en: ".", es: "." }),
      ]),
      COOKIES_MANAGE,
      text({
        en: "You can delete what the website stores from your browser settings. If you delete the technical items, you will be signed out.",
        es: "Puedes borrar lo que guarda el sitio web desde los ajustes de tu navegador. Si borras lo técnico, se cerrará tu sesión.",
      }),
    ])
  }
}

export const COOKIES_DOCUMENT = new CookiesDocument({
  documentId: LegalDocumentId.Cookies,
  page: {
    id: "cookies",
    redirect: "/cookies",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Cookie Policy", es: "Política de cookies" },
    description: {
      en: "What Chaca stores in your browser, what for and for how long.",
      es: "Qué guarda Chaca en tu navegador, para qué y durante cuánto tiempo.",
    },
  },
})

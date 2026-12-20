import { Bold, DocContent, ExternalUrl, Literal, PageLink, Text } from "../../../content-model"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { mixed, section, text } from "../../helpers/blocks"
import { LegalContext } from "../legal-context"
import { LegalDocument } from "../legal-document"
import { PRIVACY_DOCUMENT } from "./privacy"
import { TERMS_DOCUMENT } from "./terms"

export const LEGAL_NOTICE_HOLDER = section("holder", {
  en: "Who is behind Chaca",
  es: "Quién está detrás de Chaca",
})

export const LEGAL_NOTICE_ACTIVITY = section("activity", { en: "Activity", es: "Actividad" })

export const LEGAL_NOTICE_CONDITIONS = section("conditions", {
  en: "Conditions of use",
  es: "Condiciones de uso",
})

class LegalNoticeDocument extends LegalDocument {
  content(context: LegalContext): DocContent {
    const holder = context.holder

    return new DocContent([
      text({
        en: "This page identifies the person who runs Chaca, as required by Spanish law on information society services (Law 34/2002, article 10).",
        es: "Esta página identifica a la persona que gestiona Chaca, como exige la ley española de servicios de la sociedad de la información (Ley 34/2002, artículo 10).",
      }),
      LEGAL_NOTICE_HOLDER,
      mixed([new Bold([new Text({ en: "Name: ", es: "Nombre: " })]), new Literal(holder.fullName)]),
      mixed([
        new Bold([new Text({ en: "Tax ID (NIF): ", es: "NIF: " })]),
        new Literal(holder.taxId),
      ]),
      mixed([
        new Bold([new Text({ en: "Address: ", es: "Domicilio: " })]),
        new Literal(holder.address),
      ]),
      mixed([
        new Bold([new Text({ en: "Email: ", es: "Correo electrónico: " })]),
        new ExternalUrl({
          url: `mailto:${holder.email}`,
          text: { en: holder.email, es: holder.email },
        }),
      ]),
      LEGAL_NOTICE_ACTIVITY,
      text({
        en: "Chaca is an online tool for designing data schemas and generating realistic mock data, with its own open-source library. The holder runs it as a self-employed individual in Spain.",
        es: "Chaca es una herramienta en línea para diseñar esquemas de datos y generar datos de prueba realistas, con su propia biblioteca de código abierto. El titular la gestiona como autónomo en España.",
      }),
      LEGAL_NOTICE_CONDITIONS,
      mixed([
        new Text({
          en: "Using the website means accepting the ",
          es: "Usar el sitio web supone aceptar los ",
        }),
        new PageLink({ target: () => TERMS_DOCUMENT }),
        new Text({ en: " and having read the ", es: " y haber leído el " }),
        new PageLink({ target: () => PRIVACY_DOCUMENT }),
        new Text({ en: ".", es: "." }),
      ]),
    ])
  }
}

export const LEGAL_NOTICE_DOCUMENT = new LegalNoticeDocument({
  documentId: LegalDocumentId.LegalNotice,
  page: {
    id: "legal-notice",
    redirect: "/legal-notice",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Legal notice", es: "Aviso legal" },
    description: {
      en: "Who runs Chaca, how to contact them and the conditions of use of the website.",
      es: "Quién gestiona Chaca, cómo contactarle y las condiciones de uso del sitio web.",
    },
  },
})

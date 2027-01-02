import {
  DataTable,
  DocContent,
  ExternalUrl,
  PageLink,
  TableCell,
  Text,
} from "../../../content-model"
import { CONTACT_PRIVACY_TARGET } from "../../constants/contact-targets"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { bullets, mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { COOKIES_DOCUMENT } from "./cookies"
import { LEGAL_NOTICE_DOCUMENT } from "./legal-notice"
import { SUBPROCESSORS_DOCUMENT } from "./subprocessors"

export const PRIVACY_CONTROLLER = section("controller", {
  en: "Who is responsible",
  es: "Responsable del tratamiento",
})
export const PRIVACY_PURPOSES = section("purposes", {
  en: "What we use your data for",
  es: "Para qué usamos tus datos",
})
export const PRIVACY_PUBLIC_PROFILE = section("public-profile", {
  en: "What anyone can see",
  es: "Qué puede ver cualquiera",
})
export const PRIVACY_RECIPIENTS = section("recipients", {
  en: "Who receives your data",
  es: "Quién recibe tus datos",
})
export const PRIVACY_TRANSFERS = section("transfers", {
  en: "International transfers",
  es: "Transferencias internacionales",
})
export const PRIVACY_RETENTION = section("retention", {
  en: "How long we keep it",
  es: "Cuánto tiempo lo conservamos",
})
export const PRIVACY_RIGHTS = section("your-rights", { en: "Your rights", es: "Tus derechos" })
export const PRIVACY_MINORS = section("minors", { en: "Minors", es: "Menores" })
export const PRIVACY_CONTACT = section("contact", { en: "Contact", es: "Contacto" })

function cell(en: string, es: string): TableCell {
  return new TableCell([new Text({ en: en, es: es })])
}

class PrivacyDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      text({
        en: "This policy explains what personal data Chaca handles, why, for how long and what rights you have, under Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018.",
        es: "Esta política explica qué datos personales trata Chaca, para qué, durante cuánto tiempo y qué derechos tienes, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018.",
      }),
      PRIVACY_CONTROLLER,
      mixed([
        new Text({
          en: "The data controller is the holder identified in the ",
          es: "El responsable del tratamiento es el titular identificado en el ",
        }),
        new PageLink({ target: () => LEGAL_NOTICE_DOCUMENT }),
        new Text({
          en: ". If you sign in with GitHub, GitHub is an independent controller of the data it handles to authenticate you, under its own privacy statement.",
          es: ". Si inicias sesión con GitHub, GitHub es un responsable independiente de los datos que trata para autenticarte, según su propia declaración de privacidad.",
        }),
      ]),
      PRIVACY_PURPOSES,
      new DataTable({
        id: "purposes-table",
        headers: [
          { en: "Purpose", es: "Finalidad" },
          { en: "Legal basis", es: "Base legal" },
          { en: "Data", es: "Datos" },
          { en: "Retention", es: "Plazo" },
        ],
        rows: [
          [
            cell("Create and run your account", "Crear y gestionar tu cuenta"),
            cell("Contract", "Contrato"),
            cell(
              "Name, email, password (hashed), profile image",
              "Nombre, correo, contraseña (cifrada), imagen de perfil",
            ),
            cell(
              "While the account exists, then 30 days",
              "Mientras exista la cuenta, y 30 días más",
            ),
          ],
          [
            cell(
              "Provide the Service: schemas, datasets, API keys and usage",
              "Prestar el Servicio: esquemas, datasets, claves de API y uso",
            ),
            cell("Contract", "Contrato"),
            cell(
              "Content you create, API keys, usage metrics",
              "Contenido que creas, claves de API, métricas de uso",
            ),
            cell(
              "While the account exists, then 30 days",
              "Mientras exista la cuenta, y 30 días más",
            ),
          ],
          [
            cell("AI features", "Funciones de IA"),
            cell("Contract", "Contrato"),
            cell("The prompts you send", "Las instrucciones que envías"),
            cell(
              "Sent to the AI provider to answer the request",
              "Se envían al proveedor de IA para responder la petición",
            ),
          ],
          [
            cell("Take payments and keep accounting records", "Cobrar y llevar la contabilidad"),
            cell("Contract and legal obligation", "Contrato y obligación legal"),
            cell(
              "Purchases, amounts, dates, payment provider identifiers",
              "Compras, importes, fechas, identificadores del proveedor de pagos",
            ),
            cell(
              "Accounting and tax period; personal data removed when the account is purged",
              "Plazo contable y fiscal; los datos personales se eliminan al purgar la cuenta",
            ),
          ],
          [
            cell("Prove that you accepted the terms", "Probar que aceptaste los términos"),
            cell("Legitimate interest", "Interés legítimo"),
            cell(
              "Version accepted, date, IP address and browser",
              "Versión aceptada, fecha, dirección IP y navegador",
            ),
            cell(
              "IP address and browser removed when the account is purged",
              "La IP y el navegador se eliminan al purgar la cuenta",
            ),
          ],
          [
            cell(
              "Answer your messages and withdrawals",
              "Responder a tus mensajes y desistimientos",
            ),
            cell("Contract and legitimate interest", "Contrato e interés legítimo"),
            cell("Email, topic, title and message", "Correo, motivo, título y mensaje"),
            cell(
              "3 years after we answer, then deleted",
              "3 años desde que respondemos, y después se eliminan",
            ),
          ],
          [
            cell(
              "Security, abuse prevention and service emails",
              "Seguridad, prevención de abusos y correos del servicio",
            ),
            cell("Legitimate interest", "Interés legítimo"),
            cell(
              "IP address, device and browser data, emails sent",
              "Dirección IP, datos del dispositivo y del navegador, correos enviados",
            ),
            cell(
              "While needed for security and to show what was sent",
              "Mientras sea necesario para la seguridad y para acreditar lo enviado",
            ),
          ],
          [
            cell(
              "Check that a person, not a bot, sends the public forms (sign-up, sign-in, password recovery, code resend and contact) to prevent fraud and abuse of the Service",
              "Comprobar que una persona, y no un bot, envía los formularios públicos (registro, inicio de sesión, recuperación de contraseña, reenvío del código y contacto) para prevenir el fraude y el abuso del Servicio",
            ),
            cell("Legitimate interest (art. 6.1.f GDPR)", "Interés legítimo (art. 6.1.f RGPD)"),
            cell(
              "IP address and browser signals read by Cloudflare (Turnstile) when the check is solved; we keep only whether it passed",
              "Dirección IP y señales del navegador que lee Cloudflare (Turnstile) al resolver la comprobación; nosotros solo conservamos si se superó",
            ),
            cell(
              "Cloudflare acts on our behalf; we do not store the result",
              "Cloudflare actúa por nuestra cuenta; no guardamos el resultado",
            ),
          ],
        ],
      }),
      PRIVACY_PUBLIC_PROFILE,
      text({
        en: "Your handle (the @name shown on your profile, which is also part of its address), your display name, your profile image and the date you joined are public: anyone, with or without an account, can see them on your profile page and next to your public datasets, and they can appear in search engines. Your public datasets, with their schemas and a sample of generated data, are visible to anyone as well. We never show your email address.",
        es: "Tu handle (el @nombre que se ve en tu perfil y que forma parte de su dirección), tu nombre visible, tu imagen de perfil y la fecha en que te registraste son públicos: cualquiera, con o sin cuenta, puede verlos en tu página de perfil y junto a tus datasets públicos, y pueden aparecer en buscadores. Tus datasets públicos, con sus esquemas y una muestra de datos generados, también son visibles para cualquiera. Nunca mostramos tu correo.",
      }),
      PRIVACY_RECIPIENTS,
      mixed([
        new Text({
          en: "We share data only with providers that process it on our behalf, listed in ",
          es: "Solo compartimos datos con proveedores que los tratan por nuestra cuenta, enumerados en ",
        }),
        new PageLink({ target: () => SUBPROCESSORS_DOCUMENT }),
        new Text({
          en: ". We do not sell your data. We may also disclose it to authorities when the law requires it.",
          es: ". No vendemos tus datos. También podemos comunicarlos a las autoridades cuando la ley lo exija.",
        }),
      ]),
      PRIVACY_TRANSFERS,
      text({
        en: "Some providers are outside the European Economic Area. In those cases the transfer relies on an adequacy decision or on the standard contractual clauses approved by the European Commission, as shown for each provider.",
        es: "Algunos proveedores están fuera del Espacio Económico Europeo. En esos casos la transferencia se apoya en una decisión de adecuación o en las cláusulas contractuales tipo aprobadas por la Comisión Europea, como se indica por proveedor.",
      }),
      PRIVACY_RETENTION,
      bullets([
        {
          en: "When you delete your account, your personal data is anonymised after 30 days. That includes your payment-provider customer record, the IP address and browser kept as proof of acceptance, and the link between you and your AI spending records.",
          es: "Cuando eliminas tu cuenta, tus datos personales se anonimizan a los 30 días. Esto incluye tu ficha de cliente en el proveedor de pagos, la IP y el navegador guardados como prueba de aceptación y el vínculo entre tú y tus registros de gasto de IA.",
        },
        {
          en: "Payment records (amounts, currencies, dates and identifiers, without personal data) are kept for the period required by accounting and tax law.",
          es: "Los registros de pago (importes, monedas, fechas e identificadores, sin datos personales) se conservan durante el plazo que exigen las obligaciones contables y fiscales.",
        },
        {
          en: "Messages sent through the contact form are kept until the matter is closed.",
          es: "Los mensajes enviados por el formulario de contacto se conservan hasta cerrar el asunto.",
        },
      ]),
      PRIVACY_RIGHTS,
      text({
        en: "You can ask for access, rectification, erasure, restriction of processing, portability and objection, and withdraw any consent you gave. We answer within one month.",
        es: "Puedes pedir el acceso, la rectificación, la supresión, la limitación del tratamiento, la portabilidad y la oposición, y retirar el consentimiento que hayas dado. Respondemos en el plazo de un mes.",
      }),
      mixed([
        new Text({
          en: "If you think we have not handled your data properly, you can complain to the Spanish Data Protection Agency (",
          es: "Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (",
        }),
        new ExternalUrl({ url: "https://www.aepd.es", text: { en: "aepd.es", es: "aepd.es" } }),
        new Text({ en: ").", es: ")." }),
      ]),
      PRIVACY_MINORS,
      text({
        en: "The Service is not for people under 14, and we do not knowingly collect their data. If you think a minor has given us data, tell us and we will delete it.",
        es: "El Servicio no es para menores de 14 años y no recabamos sus datos a sabiendas. Si crees que un menor nos ha dado datos, avísanos y los eliminaremos.",
      }),
      PRIVACY_CONTACT,
      mixed([
        new Text({
          en: "To exercise your rights or ask anything about this policy, write to ",
          es: "Para ejercer tus derechos o preguntar algo sobre esta política, escribe a ",
        }),
        new ExternalUrl({
          url: "mailto:privacy@chaca.run",
          text: { en: "privacy@chaca.run", es: "privacy@chaca.run" },
        }),
        new Text({ en: " or use the ", es: " o usa el " }),
        new PageLink({
          target: CONTACT_PRIVACY_TARGET,
          text: [
            new Text({
              en: "contact form with the topic Privacy",
              es: "formulario de contacto con el motivo Privacidad",
            }),
          ],
        }),
        new Text({ en: ". Cookies are explained in the ", es: ". Las cookies se explican en la " }),
        new PageLink({ target: () => COOKIES_DOCUMENT }),
        new Text({ en: ".", es: "." }),
      ]),
    ])
  }
}

export const PRIVACY_DOCUMENT = new PrivacyDocument({
  documentId: LegalDocumentId.Privacy,
  page: {
    id: "privacy",
    redirect: "/privacy",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Privacy Policy", es: "Política de privacidad" },
    description: {
      en: "How Chaca, the online mock data generator, collects, uses and protects your personal data.",
      es: "Cómo Chaca, el generador de datos de prueba en línea, recopila, usa y protege tus datos personales.",
    },
  },
})

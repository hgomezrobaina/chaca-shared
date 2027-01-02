import { DocContent, PageLink, Text } from "../../../content-model"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { bullets, mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { TERMS_COMMUNITY, TERMS_DOCUMENT } from "./terms"

export const ACCEPTABLE_USE_OVERVIEW = section("overview", { en: "Overview", es: "Generalidades" })
export const ACCEPTABLE_USE_PROHIBITED = section("prohibited-uses", {
  en: "Prohibited uses",
  es: "Usos prohibidos",
})
export const ACCEPTABLE_USE_API = section("api", {
  en: "API and automated use",
  es: "API y uso automatizado",
})
export const ACCEPTABLE_USE_AI = section("ai", { en: "AI features", es: "Funciones con IA" })
export const ACCEPTABLE_USE_DATA = section("generated-data", {
  en: "Generated data",
  es: "Datos generados",
})
export const ACCEPTABLE_USE_SECURITY = section("security", {
  en: "Security and integrity",
  es: "Seguridad e integridad",
})
export const ACCEPTABLE_USE_ENFORCEMENT = section("enforcement", {
  en: "Enforcement",
  es: "Aplicación",
})

class AcceptableUseDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      text({
        en: 'This policy sets out what you can and cannot do when using Chaca (the "Service"). It supplements the Terms of Service; if you break it, we may limit, suspend or end your access.',
        es: 'Esta política establece lo que puedes y no puedes hacer al usar Chaca (el "Servicio"). Complementa los Términos de Servicio; si la incumples, podemos limitar, suspender o terminar tu acceso.',
      }),
      ACCEPTABLE_USE_OVERVIEW,
      text({
        en: "You are responsible for how you use the Service and for any activity carried out through your account or API keys. Use the Service lawfully and respect others.",
        es: "Eres responsable de cómo usas el Servicio y de cualquier actividad realizada a través de tu cuenta o tus claves de API. Usa el Servicio de forma lícita y respeta a los demás.",
      }),
      ACCEPTABLE_USE_PROHIBITED,
      bullets([
        {
          en: "Use the Service for any unlawful, fraudulent, deceptive or harmful purpose.",
          es: "Usar el Servicio con fines ilícitos, fraudulentos, engañosos o dañinos.",
        },
        {
          en: "Infringe the intellectual property, privacy or other rights of any third party.",
          es: "Infringir la propiedad intelectual, la privacidad u otros derechos de terceros.",
        },
        {
          en: "Upload or distribute malware, or use the Service to deliver harmful or illegal content.",
          es: "Subir o distribuir software malicioso, o usar el Servicio para entregar contenido dañino o ilegal.",
        },
        {
          en: "Resell, sublicense or redistribute the Service without our written permission.",
          es: "Revender, sublicenciar o redistribuir el Servicio sin nuestro permiso por escrito.",
        },
      ]),
      ACCEPTABLE_USE_API,
      text({
        en: "Keep your API keys confidential and do not share them. Respect the rate limits and quotas of your plan, and do not try to bypass or inflate them. We may throttle, suspend or revoke keys that we reasonably believe are being abused or that threaten the stability of the Service.",
        es: "Mantén tus claves de API en secreto y no las compartas. Respeta los límites de tasa y las cuotas de tu plan, y no intentes eludirlos ni inflarlos. Podemos limitar, suspender o revocar claves que razonablemente creamos que se usan de forma abusiva o que amenacen la estabilidad del Servicio.",
      }),
      ACCEPTABLE_USE_AI,
      text({
        en: "Do not submit personal, confidential or sensitive information in AI prompts. Do not use AI features to generate unlawful, infringing, deceptive or abusive content, or to try to reverse engineer the underlying models.",
        es: "No envíes información personal, confidencial o sensible en las instrucciones de IA. No uses las funciones de IA para generar contenido ilícito, infractor, engañoso o abusivo, ni para intentar hacer ingeniería inversa de los modelos subyacentes.",
      }),
      ACCEPTABLE_USE_DATA,
      text({
        en: "Chaca is meant to generate mock and test data. Do not use it to generate, store or distribute real personal data or sensitive data, or to impersonate real people.",
        es: "Chaca está pensado para generar datos de prueba y simulados. No lo uses para generar, almacenar o distribuir datos personales reales o datos sensibles, ni para suplantar a personas reales.",
      }),
      mixed([
        new Text({
          en: "These rules also apply to the datasets you make public. What publishing means, and how public content is reported and withdrawn, is explained in ",
          es: "Estas reglas también se aplican a los datasets que haces públicos. Qué significa publicar, y cómo se reporta y se retira el contenido público, se explica en ",
        }),
        new PageLink({
          target: () => TERMS_DOCUMENT,
          anchor: () => TERMS_COMMUNITY,
          text: [
            new Text({
              en: "Public content and the community",
              es: "Contenido público y comunidad",
            }),
          ],
        }),
        new Text({
          en: ", in the Terms of Service.",
          es: ", en los Términos de Servicio.",
        }),
      ]),
      ACCEPTABLE_USE_SECURITY,
      text({
        en: "Do not disrupt or overload the Service, try to gain unauthorised access to it or its infrastructure, probe or scan for vulnerabilities without authorisation, or interfere with other users.",
        es: "No interrumpas ni sobrecargues el Servicio, no intentes obtener acceso no autorizado a él o a su infraestructura, no busques ni escanees vulnerabilidades sin autorización, ni interfieras con otros usuarios.",
      }),
      ACCEPTABLE_USE_ENFORCEMENT,
      text({
        en: "If you break this policy, we may remove content, limit or disable access, suspend or end your account and, where appropriate, report the activity to the authorities. To report an abuse, write through the Contact page.",
        es: "Si incumples esta política, podemos eliminar contenido, limitar o deshabilitar el acceso, suspender o terminar tu cuenta y, cuando corresponda, comunicar la actividad a las autoridades. Para denunciar un abuso, escribe desde la página de Contacto.",
      }),
    ])
  }
}

export const ACCEPTABLE_USE_DOCUMENT = new AcceptableUseDocument({
  documentId: LegalDocumentId.AcceptableUse,
  page: {
    id: "acceptable-use",
    redirect: "/acceptable-use",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Acceptable Use Policy", es: "Política de uso aceptable" },
    description: {
      en: "The rules that govern acceptable use of Chaca, the online mock data generator and API.",
      es: "Las reglas que rigen el uso aceptable de Chaca, el generador de datos de prueba y la API en línea.",
    },
  },
})

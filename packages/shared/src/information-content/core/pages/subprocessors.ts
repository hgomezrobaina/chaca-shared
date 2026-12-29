import { DataTable, DocContent, PageLink, TableCell, Text } from "../../../content-model"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { PRIVACY_DOCUMENT } from "./privacy"

export const SUBPROCESSORS_PROVIDERS = section("providers", {
  en: "Providers that process data for us",
  es: "Proveedores que tratan datos por nuestra cuenta",
})
export const SUBPROCESSORS_AI = section("ai", { en: "AI features", es: "Funciones de IA" })
export const SUBPROCESSORS_CHANGES = section("changes", { en: "Changes", es: "Cambios" })

const EEA = { en: "European Union", es: "Unión Europea" }
const US_SCC = {
  en: "United States, standard contractual clauses or Data Privacy Framework",
  es: "Estados Unidos, cláusulas contractuales tipo o Marco de Privacidad de Datos",
}

interface ProviderRow {
  name: string
  purpose: { en: string; es: string }
  data: { en: string; es: string }
  location: { en: string; es: string }
}

const PROVIDERS: ProviderRow[] = [
  {
    name: "Hetzner",
    purpose: {
      en: "Hosting of the servers and database",
      es: "Alojamiento de los servidores y la base de datos",
    },
    data: { en: "All data of the Service", es: "Todos los datos del Servicio" },
    location: EEA,
  },
  {
    name: "Cloudflare",
    purpose: {
      en: "DNS, storage of backups and bot verification of the public forms (Turnstile)",
      es: "DNS, almacenamiento de copias de seguridad y verificación anti-bot de los formularios públicos (Turnstile)",
    },
    data: {
      en: "Backups of the database, domain traffic, IP address and browser signals when the bot verification is solved",
      es: "Copias de seguridad de la base de datos, tráfico del dominio, dirección IP y señales del navegador al resolver la verificación anti-bot",
    },
    location: US_SCC,
  },
  {
    name: "Grafana Cloud",
    purpose: { en: "Monitoring and logs", es: "Monitorización y registros" },
    data: { en: "Technical logs and metrics", es: "Registros técnicos y métricas" },
    location: US_SCC,
  },
  {
    name: "DigitalOcean",
    purpose: {
      en: "Spare hosting for disaster-recovery drills",
      es: "Alojamiento de reserva para simulacros de recuperación",
    },
    data: { en: "Test restores of backups", es: "Restauraciones de prueba de las copias" },
    location: US_SCC,
  },
  {
    name: "Vercel",
    purpose: { en: "Hosting of the website", es: "Alojamiento del sitio web" },
    data: {
      en: "IP address and technical request data",
      es: "Dirección IP y datos técnicos de las peticiones",
    },
    location: US_SCC,
  },
  {
    name: "Stripe",
    purpose: { en: "Payments and refunds", es: "Pagos y reembolsos" },
    data: {
      en: "Name, email, payment details, purchases",
      es: "Nombre, correo, datos de pago, compras",
    },
    location: US_SCC,
  },
  {
    name: "Resend",
    purpose: { en: "Transactional emails", es: "Correos transaccionales" },
    data: {
      en: "Email address and the content of the emails",
      es: "Correo y contenido de los correos",
    },
    location: US_SCC,
  },
  {
    name: "Anthropic",
    purpose: { en: "AI features", es: "Funciones de IA" },
    data: { en: "The prompts you send", es: "Las instrucciones que envías" },
    location: US_SCC,
  },
]

function cell(en: string, es: string): TableCell {
  return new TableCell([new Text({ en: en, es: es })])
}

class SubprocessorsDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      mixed([
        new Text({
          en: "These are the providers that process personal data on behalf of Chaca. This page completes the ",
          es: "Estos son los proveedores que tratan datos personales por cuenta de Chaca. Esta página completa la ",
        }),
        new PageLink({ target: () => PRIVACY_DOCUMENT }),
        new Text({ en: ".", es: "." }),
      ]),
      SUBPROCESSORS_PROVIDERS,
      new DataTable({
        id: "subprocessors-table",
        headers: [
          { en: "Provider", es: "Proveedor" },
          { en: "What for", es: "Para qué" },
          { en: "Data", es: "Datos" },
          { en: "Location and safeguard", es: "Ubicación y garantía" },
        ],
        rows: PROVIDERS.map((provider) => {
          return [
            new TableCell([new Text({ en: provider.name, es: provider.name })]),
            cell(provider.purpose.en, provider.purpose.es),
            cell(provider.data.en, provider.data.es),
            cell(provider.location.en, provider.location.es),
          ]
        }),
      }),
      SUBPROCESSORS_AI,
      text({
        en: "When you use AI features, the prompt you send goes to Anthropic to produce the result. Do not include personal or sensitive information in your prompts.",
        es: "Cuando usas las funciones de IA, la instrucción que envías va a Anthropic para producir el resultado. No incluyas información personal o sensible en tus instrucciones.",
      }),
      SUBPROCESSORS_CHANGES,
      text({
        en: "We may add or replace providers as the Service changes. We will update this page and its date.",
        es: "Podemos añadir o sustituir proveedores a medida que el Servicio cambie. Actualizaremos esta página y su fecha.",
      }),
    ])
  }
}

export const SUBPROCESSORS_DOCUMENT = new SubprocessorsDocument({
  documentId: LegalDocumentId.Subprocessors,
  page: {
    id: "subprocessors",
    redirect: "/subprocessors",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Subprocessors", es: "Subencargados" },
    description: {
      en: "The providers that process personal data on behalf of Chaca, what for and where.",
      es: "Los proveedores que tratan datos personales por cuenta de Chaca, para qué y dónde.",
    },
  },
})

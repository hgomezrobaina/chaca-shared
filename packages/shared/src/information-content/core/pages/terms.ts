import { DocContent, PageLink, Text } from "../../../content-model"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { bullets, mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { ACCEPTABLE_USE_DOCUMENT } from "./acceptable-use"
import { LEGAL_NOTICE_DOCUMENT } from "./legal-notice"
import { PRIVACY_DOCUMENT } from "./privacy"
import { REFUNDS_DOCUMENT } from "./refunds"

export const TERMS_HOLDER = section("holder", { en: "Who we are", es: "Quiénes somos" })
export const TERMS_SERVICE = section("service", { en: "The service", es: "El servicio" })
export const TERMS_ACCOUNTS = section("accounts", {
  en: "Accounts and age",
  es: "Cuentas y edad",
})
export const TERMS_PURCHASES = section("purchases", {
  en: "Plans, packs and payments",
  es: "Planes, packs y pagos",
})
export const TERMS_WITHDRAWAL = section("withdrawal", {
  en: "Right of withdrawal and refunds",
  es: "Derecho de desistimiento y reembolsos",
})
export const TERMS_ACCEPTABLE_USE = section("acceptable-use", {
  en: "Acceptable use",
  es: "Uso aceptable",
})
export const TERMS_COMMUNITY = section("community", {
  en: "Public content and the community",
  es: "Contenido público y comunidad",
})
export const TERMS_LIABILITY = section("liability", {
  en: "Warranties and liability",
  es: "Garantías y responsabilidad",
})
export const TERMS_GOVERNING_LAW = section("governing-law", {
  en: "Governing law and courts",
  es: "Ley aplicable y tribunales",
})
export const TERMS_PREVAILING_LANGUAGE = section("prevailing-language", {
  en: "Language",
  es: "Idioma",
})
export const TERMS_CHANGES = section("changes", { en: "Changes", es: "Cambios" })

class TermsDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      text({
        en: 'These terms govern your use of the Chaca website, web application, API and related services (the "Service"). By creating an account or using the Service you accept them. If you do not agree, do not use the Service.',
        es: 'Estos términos rigen tu uso del sitio web, la aplicación web, la API y los servicios relacionados de Chaca (el "Servicio"). Al crear una cuenta o usar el Servicio los aceptas. Si no estás de acuerdo, no uses el Servicio.',
      }),
      TERMS_HOLDER,
      mixed([
        new Text({
          en: "Chaca is run by the person identified in the ",
          es: "Chaca la gestiona la persona identificada en el ",
        }),
        new PageLink({ target: () => LEGAL_NOTICE_DOCUMENT }),
        new Text({
          en: ". The ",
          es: ". El ",
        }),
        new PageLink({ target: () => PRIVACY_DOCUMENT }),
        new Text({
          en: " explains how personal data is handled.",
          es: " explica cómo se tratan los datos personales.",
        }),
      ]),
      TERMS_SERVICE,
      text({
        en: "Chaca is an online tool to design schemas and generate realistic mock data, export it to several formats (JSON, CSV, TypeScript, JavaScript, Python, Java, SQL) and consume it through an API. It also offers AI-assisted features. Features may be added, changed or removed over time.",
        es: "Chaca es una herramienta en línea para diseñar esquemas y generar datos de prueba realistas, exportarlos a varios formatos (JSON, CSV, TypeScript, JavaScript, Python, Java, SQL) y consumirlos mediante una API. También ofrece funciones asistidas por IA. Las funciones pueden añadirse, cambiarse o retirarse con el tiempo.",
      }),
      bullets([
        {
          en: "API keys are personal: keep them secret, you are responsible for the requests made with them, and the limits of your plan apply.",
          es: "Las claves de API son personales: mantenlas en secreto, eres responsable de las peticiones hechas con ellas y se aplican los límites de tu plan.",
        },
        {
          en: "AI features send your prompt to an AI provider (see Subprocessors). Do not include personal, confidential or sensitive information in prompts. AI output can be wrong: review it before using it.",
          es: "Las funciones de IA envían tu instrucción a un proveedor de IA (ver Subencargados). No incluyas información personal, confidencial o sensible en las instrucciones. El resultado de la IA puede ser erróneo: revísalo antes de usarlo.",
        },
        {
          en: "You keep ownership of your schemas, configurations and generated data. You give us a limited licence to host and process them only to run the Service.",
          es: "Conservas la titularidad de tus esquemas, configuraciones y datos generados. Nos das una licencia limitada para alojarlos y procesarlos solo para prestar el Servicio.",
        },
        {
          en: "The Service, its software, design and brand belong to the holder. The open-source library is under its own licence (MIT), which does not cover the hosted Service or the brand.",
          es: "El Servicio, su software, diseño y marca son del titular. La biblioteca de código abierto tiene su propia licencia (MIT), que no cubre el Servicio alojado ni la marca.",
        },
        {
          en: "The Service relies on third-party providers (payments, AI, email, hosting). We are not responsible for their own services.",
          es: "El Servicio depende de proveedores externos (pagos, IA, correo, alojamiento). No respondemos de sus propios servicios.",
        },
      ]),
      TERMS_ACCOUNTS,
      text({
        en: "You must be at least 14 years old to use the Service, and at least 18 to buy anything. You are responsible for keeping your credentials safe, for the activity in your account and for giving us accurate information. Tell us if you notice unauthorised use.",
        es: "Debes tener al menos 14 años para usar el Servicio y al menos 18 para comprar. Eres responsable de mantener seguras tus credenciales, de la actividad de tu cuenta y de darnos información veraz. Avísanos si detectas un uso no autorizado.",
      }),
      text({
        en: "You can delete your account at any time. We may suspend or end your access if you break these terms, if the law requires it, or to protect the Service or other users.",
        es: "Puedes eliminar tu cuenta en cualquier momento. Podemos suspender o terminar tu acceso si incumples estos términos, si la ley lo exige o para proteger el Servicio o a otros usuarios.",
      }),
      TERMS_PURCHASES,
      text({
        en: "Chaca has a free plan (Free) and paid options. Everything is paid once, with no renewals or recurring charges.",
        es: "Chaca tiene un plan gratuito (Free) y opciones de pago. Todo se paga una vez, sin renovaciones ni cargos recurrentes.",
      }),
      bullets([
        {
          en: "Pro: a one-time payment, with the plan for life.",
          es: "Pro: un pago único, con el plan de por vida.",
        },
        {
          en: "Custom plans: granted for life or for a number of months, as agreed.",
          es: "Planes a medida: concedidos de por vida o por un número de meses, según lo acordado.",
        },
        {
          en: "AI credit packs: credits that do not expire. A response in progress can leave your balance slightly negative; you cannot use AI again until you add credits.",
          es: "Packs de créditos de IA: créditos que no caducan. Una respuesta en curso puede dejar tu saldo ligeramente en negativo; no podrás volver a usar la IA hasta añadir créditos.",
        },
      ]),
      text({
        en: "Payments are processed by Stripe. Prices are shown before paying and include the taxes that apply.",
        es: "Los pagos los procesa Stripe. Los precios se muestran antes de pagar e incluyen los impuestos que correspondan.",
      }),
      TERMS_WITHDRAWAL,
      mixed([
        new Text({
          en: "You can withdraw from any purchase within 14 days of paying, from Billing in your account. When you pay you ask for the service to start immediately; if you withdraw, we refund the price minus the part you have already used, except in the cases of a full refund. The details and the formula are in the ",
          es: "Puedes desistir de cualquier compra en los 14 días siguientes al pago, desde Facturación en tu cuenta. Al pagar solicitas que el servicio empiece de inmediato; si desistes, te devolvemos el precio menos la parte que ya hayas usado, salvo en los casos de reembolso íntegro. El detalle y la fórmula están en la ",
        }),
        new PageLink({ target: () => REFUNDS_DOCUMENT }),
        new Text({ en: ".", es: "." }),
      ]),
      TERMS_ACCEPTABLE_USE,
      mixed([
        new Text({
          en: "Use the Service lawfully. The rules of use are in the ",
          es: "Usa el Servicio de forma lícita. Las reglas de uso están en la ",
        }),
        new PageLink({ target: () => ACCEPTABLE_USE_DOCUMENT }),
        new Text({
          en: ". Breaking them can lead to limits, suspension or termination.",
          es: ". Incumplirlas puede llevar a límites, suspensión o terminación.",
        }),
      ]),
      TERMS_COMMUNITY,
      text({
        en: "Chaca has a public community where anyone, with or without an account, can see the datasets that have been made public: their schemas, a sample of generated data and the handle, display name and profile image of their author.",
        es: "Chaca tiene una comunidad pública donde cualquiera, con o sin cuenta, puede ver los datasets que se han hecho públicos: sus esquemas, una muestra de datos generados y el handle, el nombre visible y la imagen de perfil de su autor.",
      }),
      bullets([
        {
          en: "Whether a dataset can be private depends on your plan. If your plan does not include private datasets, such as the Free plan, every dataset you create is public, including the ones you create with AI or by cloning. If your plan includes them, new datasets are private and you decide when to publish each one.",
          es: "Que un dataset pueda ser privado depende de tu plan. Si tu plan no incluye datasets privados, como el plan Free, todo dataset que crees es público, también los que crees con IA o clonando. Si tu plan los incluye, los datasets nuevos son privados y tú decides cuándo publicar cada uno.",
        },
        {
          en: "When a dataset is public, you allow Chaca to show it to anyone, in the community and at its own address, and you allow any account to clone it and use the copy. You keep ownership of what you publish.",
          es: "Cuando un dataset es público, permites que Chaca lo muestre a cualquiera, en la comunidad y en su propia dirección, y que cualquier cuenta lo clone y use la copia. Conservas la titularidad de lo que publicas.",
        },
        {
          en: "Any account can report a public dataset from its page, choosing a reason (spam, offensive content, personal data, copyright, malicious code or another reason) and explaining it. Without an account, you can report it through the Contact page.",
          es: "Cualquier cuenta puede reportar un dataset público desde su página, eligiendo un motivo (spam, contenido ofensivo, datos personales, derechos de autor, código malicioso u otro motivo) y explicándolo. Sin cuenta, puedes reportarlo desde la página de Contacto.",
        },
        {
          en: "We may withdraw a public dataset from the community if it breaks these terms or the Acceptable Use Policy. We tell its author by email, with the reason. A withdrawn dataset stays in its author's account and can still be edited, but it cannot be made public again until we lift the withdrawal.",
          es: "Podemos retirar un dataset público de la comunidad si incumple estos términos o la Política de uso aceptable. Se lo comunicamos a su autor por correo, con el motivo. Un dataset retirado sigue en la cuenta de su autor y se puede seguir editando, pero no puede volver a ser público hasta que levantemos la retirada.",
        },
        {
          en: "If you delete a public dataset, make it private or delete your account, the original stops being public. Copies that other accounts have already cloned are not removed.",
          es: "Si borras un dataset público, lo pasas a privado o eliminas tu cuenta, el original deja de ser público. Las copias que otras cuentas ya hayan clonado no se eliminan.",
        },
      ]),
      TERMS_LIABILITY,
      text({
        en: "The Service is provided as available. Nothing in these terms limits the rights you have as a consumer under the law, nor the liability that cannot be excluded by law. Within what the law allows, we are not liable for indirect damages or loss of data or profit, and our liability for a claim is limited to what you paid in the twelve months before the event.",
        es: "El Servicio se presta según disponibilidad. Nada de estos términos limita los derechos que tienes como consumidor según la ley, ni la responsabilidad que la ley no permite excluir. Dentro de lo que la ley permite, no respondemos de daños indirectos ni de la pérdida de datos o beneficios, y nuestra responsabilidad por una reclamación se limita a lo que hayas pagado en los doce meses anteriores al hecho.",
      }),
      TERMS_GOVERNING_LAW,
      text({
        en: "These terms are governed by Spanish law. If you are a consumer, the courts of your place of residence are competent, and nothing here prevents you from going to them.",
        es: "Estos términos se rigen por la ley española. Si eres consumidor, son competentes los tribunales de tu domicilio, y nada de lo aquí dicho te impide acudir a ellos.",
      }),
      TERMS_PREVAILING_LANGUAGE,
      text({
        en: "These terms are published in Spanish and English. If the two versions differ, the Spanish one prevails.",
        es: "Estos términos se publican en español y en inglés. Si las dos versiones difieren, prevalece la española.",
      }),
      TERMS_CHANGES,
      text({
        en: "We may update the Service or these terms. The date of the current version is shown at the top. If a change is important, we will tell you in advance, for example by email.",
        es: "Podemos actualizar el Servicio o estos términos. La fecha de la versión vigente figura arriba. Si un cambio es importante, te avisaremos con antelación, por ejemplo por correo.",
      }),
    ])
  }
}

export const TERMS_DOCUMENT = new TermsDocument({
  documentId: LegalDocumentId.Terms,
  page: {
    id: "terms",
    redirect: "/terms",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Terms of Service", es: "Términos de Servicio" },
    description: {
      en: "The terms that govern your access to and use of Chaca, the online mock data generator.",
      es: "Los términos que rigen tu acceso y uso de Chaca, el generador de datos de prueba en línea.",
    },
  },
})

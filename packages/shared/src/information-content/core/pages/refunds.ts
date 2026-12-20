import { DocContent, ExternalUrl, PageLink, Text } from "../../../content-model"
import { BILLING_TARGET, CONTACT_WITHDRAWAL_TARGET } from "../../constants/contact-targets"
import { LegalDocumentId } from "../../constants/legal-document-id"
import { bullets, mixed, section, text } from "../../helpers/blocks"
import { LegalDocument } from "../legal-document"
import { LEGAL_NOTICE_DOCUMENT } from "./legal-notice"
import { TERMS_DOCUMENT } from "./terms"

export const REFUNDS_WITHDRAWAL = section("withdrawal", {
  en: "Right of withdrawal",
  es: "Derecho de desistimiento",
})
export const REFUNDS_FULL = section("full-refund", {
  en: "When you get everything back",
  es: "Cuándo te devolvemos todo",
})
export const REFUNDS_PROPORTIONAL = section("proportional-refund", {
  en: "When you get a proportional refund",
  es: "Cuándo te devolvemos una parte",
})
export const REFUNDS_REMOVED = section("what-is-removed", {
  en: "What is removed when you withdraw",
  es: "Qué se retira al desistir",
})
export const REFUNDS_HOW = section("how-to-withdraw", {
  en: "How to withdraw",
  es: "Cómo desistir",
})
export const REFUNDS_TIMING = section("timing", { en: "Timing and payment", es: "Plazos y pago" })
export const REFUNDS_FORM = section("withdrawal-form", {
  en: "Model withdrawal form",
  es: "Formulario modelo de desistimiento",
})
export const REFUNDS_CONTACT = section("contact", { en: "Contact", es: "Contacto" })

class RefundsDocument extends LegalDocument {
  content(): DocContent {
    return new DocContent([
      text({
        en: "Everything on Chaca is paid once: Pro, custom plans and AI credit packs. This page explains when you can withdraw from a purchase and how much you get back.",
        es: "Todo en Chaca se paga una vez: Pro, planes a medida y packs de créditos de IA. Esta página explica cuándo puedes desistir de una compra y cuánto te devolvemos.",
      }),
      REFUNDS_WITHDRAWAL,
      text({
        en: "You have 14 calendar days from the day you pay to withdraw from any purchase, without giving a reason. When you pay, you ask for the service to start immediately, so the amount you get back takes into account what you have already used.",
        es: "Tienes 14 días naturales desde el día del pago para desistir de cualquier compra, sin dar ninguna razón. Al pagar solicitas que el servicio empiece de inmediato, así que el importe que te devolvemos tiene en cuenta lo que ya hayas usado.",
      }),
      REFUNDS_FULL,
      bullets([
        {
          en: "The first plan purchase of your account.",
          es: "La primera compra de plan de tu cuenta.",
        },
        {
          en: "A credit pack you have not started using (your current balance is at least the credits of the pack).",
          es: "Un pack de créditos que no has empezado a usar (tu saldo actual es al menos igual a los créditos del pack).",
        },
        {
          en: "A purchase that gives no credits.",
          es: "Una compra que no da créditos.",
        },
      ]),
      REFUNDS_PROPORTIONAL,
      text({
        en: "In any other case we return the price you paid minus the credits of that purchase you have already spent, each valued at the price you paid divided by the credits of the purchase. The result is rounded up to the cent in your favour and is never less than zero.",
        es: "En cualquier otro caso te devolvemos el precio que pagaste menos los créditos de esa compra que ya hayas gastado, cada uno valorado al precio pagado dividido entre los créditos de la compra. El resultado se redondea al céntimo a tu favor y nunca es menor que cero.",
      }),
      text({
        en: "Example: a pack of 1,000 credits that cost €9.00, with 400 credits spent. Each credit is worth €0.009, so 400 credits are €3.60 and you get back €9.00 − €3.60 = €5.40.",
        es: "Ejemplo: un pack de 1.000 créditos que costó 9,00 €, con 400 créditos gastados. Cada crédito vale 0,009 €, así que 400 créditos son 3,60 € y te devolvemos 9,00 € − 3,60 € = 5,40 €.",
      }),
      text({
        en: "The credits spent are the credits of the purchase minus your current balance, never less than zero nor more than the credits of the purchase. If a refund was already made for that purchase, it is deducted from the amount.",
        es: "Los créditos gastados son los créditos de la compra menos tu saldo actual, sin bajar de cero ni superar los créditos de la compra. Si ya se hizo un reembolso de esa compra, se descuenta del importe.",
      }),
      REFUNDS_REMOVED,
      bullets([
        {
          en: "If you withdraw from a plan, your account goes back to the default plan.",
          es: "Si desistes de un plan, tu cuenta vuelve al plan por defecto.",
        },
        {
          en: "If the purchase gave credits, the credits that remain from it are taken off your balance.",
          es: "Si la compra daba créditos, se restan de tu saldo los créditos que queden de ella.",
        },
      ]),
      REFUNDS_HOW,
      mixed([
        new Text({
          en: "With your account: open ",
          es: "Con tu cuenta: abre ",
        }),
        new PageLink({ target: BILLING_TARGET }),
        new Text({
          en: ', find the purchase and press "Withdraw from contract". You will see what is refunded before confirming.',
          es: ", busca la compra y pulsa «Desistir del contrato». Verás lo que se devuelve antes de confirmar.",
        }),
      ]),
      mixed([
        new Text({
          en: "Without access to your account: use the ",
          es: "Sin acceso a tu cuenta: usa el ",
        }),
        new PageLink({
          target: CONTACT_WITHDRAWAL_TARGET,
          text: [
            new Text({
              en: "contact form with the topic Withdrawal",
              es: "formulario de contacto con el motivo Desistimiento",
            }),
          ],
        }),
        new Text({
          en: ", or write to ",
          es: ", o escribe a ",
        }),
        new ExternalUrl({
          url: "mailto:privacy@chaca.run",
          text: { en: "privacy@chaca.run", es: "privacy@chaca.run" },
        }),
        new Text({
          en: ", saying the email of the account and which purchase. Your withdrawal counts from the day you send it.",
          es: ", indicando el correo de la cuenta y qué compra. Tu desistimiento cuenta desde el día en que lo envías.",
        }),
      ]),
      REFUNDS_TIMING,
      text({
        en: "We refund to the same payment method you used, at most 14 days after receiving your withdrawal. When you withdraw from your account the refund is requested immediately and you get an email confirming it. After the 14 days there is no refund.",
        es: "Devolvemos el dinero al mismo medio de pago que usaste, como máximo 14 días después de recibir tu desistimiento. Cuando desistes desde tu cuenta, el reembolso se solicita al momento y recibes un correo que lo confirma. Pasados los 14 días no hay reembolso.",
      }),
      REFUNDS_FORM,
      text({
        en: "You can use this model, but it is not compulsory (Annex B of the consumer law).",
        es: "Puedes usar este modelo, pero no es obligatorio (anexo B del texto refundido de la Ley de consumidores).",
      }),
      mixed([
        new Text({
          en: "To the attention of the holder of Chaca (see the ",
          es: "A la atención del titular de Chaca (véase el ",
        }),
        new PageLink({ target: () => LEGAL_NOTICE_DOCUMENT }),
        new Text({ en: "):", es: "):" }),
      ]),
      bullets([
        {
          en: "I hereby give notice that I withdraw from my contract for the provision of the following service: [plan or credit pack].",
          es: "Por la presente le comunico que desisto de mi contrato de prestación del siguiente servicio: [plan o pack de créditos].",
        },
        { en: "Ordered on: [date].", es: "Contratado el: [fecha]." },
        { en: "Name of the consumer: [name].", es: "Nombre del consumidor: [nombre]." },
        { en: "Email of the account: [email].", es: "Correo de la cuenta: [correo]." },
        { en: "Date: [date].", es: "Fecha: [fecha]." },
      ]),
      REFUNDS_CONTACT,
      mixed([
        new Text({
          en: "These rules complete the ",
          es: "Estas reglas completan los ",
        }),
        new PageLink({ target: () => TERMS_DOCUMENT }),
        new Text({
          en: ". For any question, write to ",
          es: ". Para cualquier duda, escribe a ",
        }),
        new ExternalUrl({
          url: "mailto:privacy@chaca.run",
          text: { en: "privacy@chaca.run", es: "privacy@chaca.run" },
        }),
        new Text({ en: ".", es: "." }),
      ]),
    ])
  }
}

export const REFUNDS_DOCUMENT = new RefundsDocument({
  documentId: LegalDocumentId.Refunds,
  page: {
    id: "refunds",
    redirect: "/refunds",
    eyebrow: { en: "Legal", es: "Legal" },
    title: { en: "Refund Policy", es: "Política de reembolsos" },
    description: {
      en: "Your 14-day right of withdrawal, when you get a full or proportional refund and how to withdraw.",
      es: "Tu derecho de desistimiento de 14 días, cuándo te devolvemos todo o una parte y cómo desistir.",
    },
  },
})

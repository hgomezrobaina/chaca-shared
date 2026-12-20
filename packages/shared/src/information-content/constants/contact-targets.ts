import { LinkTarget } from "../../content-model"

/** El formulario de contacto con el motivo ya elegido: las páginas legales lo enlazan. */
export const CONTACT_PRIVACY_TARGET: LinkTarget = {
  redirect: "/contact-us?topic=privacy",
  title: { en: "Contact form (Privacy)", es: "Formulario de contacto (Privacidad)" },
}

export const CONTACT_WITHDRAWAL_TARGET: LinkTarget = {
  redirect: "/contact-us?topic=withdrawal",
  title: { en: "Contact form (Withdrawal)", es: "Formulario de contacto (Desistimiento)" },
}

export const CONTACT_TARGET: LinkTarget = {
  redirect: "/contact-us",
  title: { en: "Contact", es: "Contacto" },
}

/** Donde el cliente ve sus compras y desiste de ellas. */
export const BILLING_TARGET: LinkTarget = {
  redirect: "/home",
  title: { en: "Billing", es: "Facturación" },
}

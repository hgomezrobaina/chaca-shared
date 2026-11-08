import { DocBlock, DocContent, LinkTarget } from "@chacajs/content-model"
import { DocContext } from "../core/base/doc-context"
import { DocPage } from "../core/base/doc-page"
import { ApiUrlBuilder } from "../helpers/api-url-builder"

export class StubPage extends DocPage {
  private readonly blocks: DocBlock[]

  constructor(slug: string, blocks: DocBlock[] = []) {
    super({
      slug: slug,
      title: { en: `Page ${slug}`, es: `Página ${slug}` },
      description: { en: `About ${slug}`, es: `Sobre ${slug}` },
    })
    this.blocks = blocks
  }

  content(): DocContent {
    return new DocContent(this.blocks)
  }
}

/**
 * El destino real de "contáctanos" es un `AppRouteTarget` de `chaca-web`, que el paquete no conoce.
 * `LinkTarget` es estructural a propósito (ver `doc-context.ts`), así que cualquier objeto con esta
 * forma sirve para probar — este es el que usan los tests que necesitan distinguir ese enlace de
 * uno a una página real (ver `page-links.test.ts`).
 */
export const FAKE_CONTACT_US: LinkTarget = {
  redirect: "/fake-contact-us",
  title: { en: "Contact us", es: "Contacto" },
}

export const FAKE_DOC_CONTEXT = new DocContext({
  urls: new ApiUrlBuilder({ base: "https://api.test/" }),
  contactUs: FAKE_CONTACT_US,
})

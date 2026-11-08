import { DocBlock, DocContent, Heading, HeadingLevel, LinkTarget } from "@chacajs/content-model"
import { DocContext } from "../core/base/doc-context"
import { DocPage } from "../core/base/doc-page"
import { ApiUrlBuilder } from "../helpers/api-url-builder"
import { DocSection } from "../core/base/doc-section"

class StubPage extends DocPage {
  private readonly blocks: DocBlock[]

  constructor(slug: string, blocks: DocBlock[]) {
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

export function buildHeading(id: string, level = HeadingLevel.Two): Heading {
  return new Heading({ level: level, id: id, title: { en: `Title ${id}`, es: `Título ${id}` } })
}

export function buildPage(slug: string, blocks: DocBlock[] = []): DocPage {
  return new StubPage(slug, blocks)
}

interface BuildSectionProps {
  url: string
  pages: DocPage[]
}

export function buildSection({ url, pages }: BuildSectionProps): DocSection {
  return new DocSection({
    url: url,
    title: { en: `Section ${url}`, es: `Sección ${url}` },
    pages: pages,
  })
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

export function buildDocContext(): DocContext {
  return new DocContext({
    urls: new ApiUrlBuilder({ base: "https://api.test/" }),
    contactUs: FAKE_CONTACT_US,
  })
}

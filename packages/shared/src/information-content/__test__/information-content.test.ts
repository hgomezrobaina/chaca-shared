import { describe, expect, it } from "vitest"
import { ContentWalker } from "../../content-model"
import { LEGAL_DOCUMENT_VERSIONS } from "../constants/legal-document-versions"
import { LegalDocumentId } from "../constants/legal-document-id"
import { InformationPage } from "../core/information-page"
import {
  ABOUT_PAGE,
  ACCEPTABLE_USE_DOCUMENT,
  COOKIES_DOCUMENT,
  LEGAL_NOTICE_DOCUMENT,
  PRIVACY_DOCUMENT,
  REFUNDS_DOCUMENT,
  SUBPROCESSORS_DOCUMENT,
  TERMS_DOCUMENT,
} from "../constants/information-pages"
import { FAKE_LEGAL_CONTEXT } from "../testing/legal-context-fixtures"

const PAGES: InformationPage[] = [
  ABOUT_PAGE,
  TERMS_DOCUMENT,
  PRIVACY_DOCUMENT,
  COOKIES_DOCUMENT,
  REFUNDS_DOCUMENT,
  ACCEPTABLE_USE_DOCUMENT,
  SUBPROCESSORS_DOCUMENT,
  LEGAL_NOTICE_DOCUMENT,
]

// Palabras de la versión anterior (ley mexicana, suscripciones) que ningún texto vigente debe repetir.
const FORBIDDEN_WORDS = [
  "Mexico",
  "México",
  "ODR",
  "non-refundable",
  "subscription",
  "suscripci",
  "ARCO",
]

describe("information pages", () => {
  describe.each(PAGES)("$id", (page) => {
    const walker = new ContentWalker()
    const content = page.content(FAKE_LEGAL_CONTEXT)

    walker.walkBlocks(content.blocks)

    it("has a route that starts with a slash", () => {
      expect(page.redirect.startsWith("/")).toBe(true)
    })

    it("has a title and a description in both languages", () => {
      expect(page.title.en.length).toBeGreaterThan(0)
      expect(page.title.es.length).toBeGreaterThan(0)
      expect(page.description.en.length).toBeGreaterThan(0)
      expect(page.description.es.length).toBeGreaterThan(0)
    })

    it("has no empty text in either language", () => {
      for (const text of walker.texts) {
        expect(text.value.en.trim().length).toBeGreaterThan(0)
        expect(text.value.es.trim().length).toBeGreaterThan(0)
      }
    })

    it("has unique heading ids", () => {
      const ids = content.headings().map((heading) => {
        return heading.id
      })

      expect(new Set(ids).size).toBe(ids.length)
    })

    it("resolves every internal link and anchor", () => {
      for (const link of walker.links) {
        expect(link.redirect.startsWith("/")).toBe(true)
      }
    })

    it("repeats no word of the previous version", () => {
      const written = walker.texts.flatMap((text) => {
        return [text.value.en, text.value.es]
      })

      for (const word of FORBIDDEN_WORDS) {
        expect(written.filter((value) => value.includes(word))).toEqual([])
      }
    })
  })

  it("uses a different route for every page", () => {
    const routes = PAGES.map((page) => {
      return page.redirect
    })

    expect(new Set(routes).size).toBe(routes.length)
  })
})

describe("legal document versions", () => {
  it.each(Object.values(LegalDocumentId))("%s has a version in YYYY-MM-DD format", (id) => {
    expect(LEGAL_DOCUMENT_VERSIONS[id]).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

function writtenOf(page: InformationPage): string {
  return JSON.stringify(page.content(FAKE_LEGAL_CONTEXT))
}

describe("the bot verification notice", () => {
  const LEGAL_LANGUAGES = ["en", "es"] as const

  it.each(LEGAL_LANGUAGES)("names Cloudflare Turnstile in the subprocessors in %s", (language) => {
    const written = writtenOf(SUBPROCESSORS_DOCUMENT)

    expect(written).toContain("Turnstile")
    expect(written).toContain("Cloudflare")
    expect(written).toContain(language === "en" ? "bot verification" : "verificación anti-bot")
  })

  it.each(LEGAL_LANGUAGES)("mentions Turnstile in the cookies page in %s", (language) => {
    const written = writtenOf(COOKIES_DOCUMENT)

    expect(written).toContain("Turnstile")
    expect(written).toContain(language === "en" ? "bot verification" : "verificación anti-bot")
  })

  it.each(LEGAL_LANGUAGES)(
    "states the legitimate interest in the privacy policy in %s",
    (language) => {
      const written = writtenOf(PRIVACY_DOCUMENT)

      expect(written).toContain(language === "en" ? "art. 6.1.f GDPR" : "art. 6.1.f RGPD")
    },
  )

  it.each([LegalDocumentId.Subprocessors, LegalDocumentId.Cookies, LegalDocumentId.Privacy])(
    "bumps the version of %s past the previous release",
    (id) => {
      expect(LEGAL_DOCUMENT_VERSIONS[id] > "2026-12-20").toBe(true)
    },
  )
})

describe("the community notice", () => {
  function headingIdsOf(page: InformationPage): string[] {
    return page
      .content(FAKE_LEGAL_CONTEXT)
      .headings()
      .map((heading) => {
        return heading.id
      })
  }

  it("adds the public content section to the terms", () => {
    expect(headingIdsOf(TERMS_DOCUMENT)).toContain("community")
  })

  it("adds what anyone can see to the privacy policy", () => {
    expect(headingIdsOf(PRIVACY_DOCUMENT)).toContain("public-profile")
  })

  it("links the acceptable use policy to the public content section of the terms", () => {
    const walker = new ContentWalker()

    walker.walkBlocks(ACCEPTABLE_USE_DOCUMENT.content().blocks)

    const redirects = walker.links.map((link) => {
      return link.redirect
    })

    expect(redirects).toContain("/terms#community")
  })

  it.each([LegalDocumentId.Terms, LegalDocumentId.Privacy, LegalDocumentId.AcceptableUse])(
    "bumps the version of %s past the bot verification release",
    (id) => {
      expect(LEGAL_DOCUMENT_VERSIONS[id] > "2026-12-29").toBe(true)
    },
  )
})

describe("the holder", () => {
  it("is read from the context, not written in the legal notice", () => {
    const content = LEGAL_NOTICE_DOCUMENT.content(FAKE_LEGAL_CONTEXT)
    const written = JSON.stringify(content)

    expect(written).toContain(FAKE_LEGAL_CONTEXT.holder.fullName)
    expect(written).toContain(FAKE_LEGAL_CONTEXT.holder.taxId)
    expect(written).toContain(FAKE_LEGAL_CONTEXT.holder.address)
  })
})

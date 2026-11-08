import { describe, expect, it } from "vitest"
import { ContentWalker } from "@chacajs/content-model"
import { DOCS } from "../../constants/docs"
import { buildDocContext, FAKE_CONTACT_US } from "../../testing/doc-builders"

describe("page links", () => {
  const redirects = DOCS.flatMap((section) => {
    return section.pages.map((page) => {
      return page.redirect
    })
  })

  it("point to a docs page that exists, unless they go to an app route", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        const walker = new ContentWalker()
        walker.walkBlocks(page.content(buildDocContext()).blocks)

        for (const link of walker.links) {
          if (link.target === FAKE_CONTACT_US) {
            continue
          }

          expect(redirects, `${page.url} enlaza a una página que no existe`).toContain(
            link.target.redirect,
          )
        }
      }
    }
  })

  it("point to a heading that belongs to the target page", () => {
    for (const section of DOCS) {
      for (const page of section.pages) {
        const walker = new ContentWalker()
        walker.walkBlocks(page.content(buildDocContext()).blocks)

        for (const link of walker.links) {
          if (link.anchor === null) {
            continue
          }

          const target = DOCS.flatMap((s) => {
            return s.pages
          }).find((p) => {
            return p.redirect === link.target.redirect
          })
          const ids = (target?.headings(buildDocContext()) ?? []).map((heading) => {
            return heading.id
          })

          expect(
            ids,
            `${page.url} enlaza a #${link.anchor.id}, que no existe en el destino`,
          ).toContain(link.anchor.id)
        }
      }
    }
  })
})

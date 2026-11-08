import { ContentWalker } from "@chacajs/content-model"
import { describe, expect, it } from "vitest"
import { buildDocContext, DOCS } from "@chacajs/docs-content"
import { BlogContext } from "../../core/blog-context"
import { BLOG_POSTS } from "../../constants/blog-posts"
import { FAKE_AUTHOR_IMAGE, FAKE_RELEASE_NOTES_VIDEO } from "../../testing/blog-context-fixtures"

const context = new BlogContext({
  releaseNotesVideo: FAKE_RELEASE_NOTES_VIDEO,
  authorImage: FAKE_AUTHOR_IMAGE,
})

describe("post links", () => {
  const redirects = DOCS.flatMap((section) => {
    return section.pages.map((page) => {
      return page.redirect
    })
  })

  it("point to a docs page that exists", () => {
    for (const post of BLOG_POSTS) {
      const walker = new ContentWalker()
      walker.walkBlocks(post.content(context).blocks)

      for (const link of walker.links) {
        expect(redirects, `${post.id} enlaza a una página que no existe`).toContain(
          link.target.redirect,
        )
      }
    }
  })

  it("point to a heading that belongs to the target page", () => {
    for (const post of BLOG_POSTS) {
      const walker = new ContentWalker()
      walker.walkBlocks(post.content(context).blocks)

      for (const link of walker.links) {
        if (link.anchor === null) {
          continue
        }

        const target = DOCS.flatMap((section) => {
          return section.pages
        }).find((page) => {
          return page.redirect === link.target.redirect
        })
        const ids = (target?.headings(buildDocContext()) ?? []).map((heading) => {
          return heading.id
        })

        expect(
          ids,
          `${post.id} enlaza a #${link.anchor.id}, que no existe en el destino`,
        ).toContain(link.anchor.id)
      }
    }
  })
})

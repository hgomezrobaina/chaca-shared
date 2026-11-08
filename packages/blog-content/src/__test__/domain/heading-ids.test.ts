import { Heading } from "@chacajs/content-model"
import { describe, expect, it } from "vitest"
import { BlogContext } from "../../core/blog-context"
import { BLOG_POSTS } from "../../constants/blog-posts"
import { FAKE_AUTHOR_IMAGE, FAKE_RELEASE_NOTES_VIDEO } from "../../testing/blog-context-fixtures"

const context = new BlogContext({
  releaseNotesVideo: FAKE_RELEASE_NOTES_VIDEO,
  authorImage: FAKE_AUTHOR_IMAGE,
})

describe("post headings", () => {
  it("never repeat an anchor id inside the same post", () => {
    for (const post of BLOG_POSTS) {
      const ids = post.headings(context).map((heading) => {
        return heading.id
      })

      expect(new Set(ids).size, `${post.id} repite un ancla`).toBe(ids.length)
    }
  })

  it("gives every heading a title in both languages", () => {
    for (const post of BLOG_POSTS) {
      for (const heading of post.headings(context)) {
        expect(heading.title.en.trim(), `${post.id}#${heading.id}`).not.toBe("")
        expect(heading.title.es.trim(), `${post.id}#${heading.id}`).not.toBe("")
      }
    }
  })

  it("lists headings in the order they are rendered", () => {
    for (const post of BLOG_POSTS) {
      const topLevelIds = post
        .content(context)
        .blocks.filter((block): block is Heading => {
          return block instanceof Heading
        })
        .map((heading) => {
          return heading.id
        })

      const headingIds = post.headings(context).map((heading) => {
        return heading.id
      })

      expect(headingIds, post.id).toEqual(topLevelIds)
    }
  })
})

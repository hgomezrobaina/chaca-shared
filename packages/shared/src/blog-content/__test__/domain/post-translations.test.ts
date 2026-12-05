import { ContentWalker } from "../../../content-model"
import { describe, expect, it } from "vitest"
import { BlogContext } from "../../core/blog-context"
import { BLOG_POSTS } from "../../constants/blog-posts"
import { FAKE_AUTHOR_IMAGE, FAKE_POST_VIDEOS } from "../../testing/blog-context-fixtures"

const context = new BlogContext({
  postVideos: FAKE_POST_VIDEOS,
  authorImage: FAKE_AUTHOR_IMAGE,
})

describe("post texts", () => {
  it("never leave both languages empty in a Text node", () => {
    for (const post of BLOG_POSTS) {
      const walker = new ContentWalker()
      walker.walkBlocks(post.content(context).blocks)

      for (const text of walker.texts) {
        const empty = text.value.en === "" && text.value.es === ""

        expect(empty, `${post.id} tiene un Text vacío en los dos idiomas`).toBe(false)
      }
    }
  })
})

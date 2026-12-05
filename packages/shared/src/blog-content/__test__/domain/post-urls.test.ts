import { describe, expect, it } from "vitest"
import { BlogContext } from "../../core/blog-context"
import { BLOG_POSTS } from "../../constants/blog-posts"
import { FAKE_AUTHOR_IMAGE, FAKE_POST_VIDEOS } from "../../testing/blog-context-fixtures"
import { EXPECTED_POST_ANCHORS } from "../doubles/expected-post-anchors"

describe("post urls and anchors", () => {
  it("keeps the url and the anchors of every post exactly as they were", () => {
    const context = new BlogContext({
      postVideos: FAKE_POST_VIDEOS,
      authorImage: FAKE_AUTHOR_IMAGE,
    })

    const found = BLOG_POSTS.map((post) => {
      return {
        id: post.id,
        link: post.link(),
        anchors: post.headings(context).map((heading) => {
          return heading.id
        }),
      }
    })

    expect(found).toEqual(EXPECTED_POST_ANCHORS)
  })
})

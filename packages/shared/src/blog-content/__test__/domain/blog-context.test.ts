import { describe, expect, it } from "vitest"
import { BlogContext } from "../../core/blog-context"
import { MissingPostVideoError } from "../../errors/missing-post-video-error"
import { FAKE_AUTHOR_IMAGE, FAKE_POST_VIDEO } from "../../testing/blog-context-fixtures"

describe("BlogContext", () => {
  const context = new BlogContext({
    postVideos: { "chaca-3-0": FAKE_POST_VIDEO },
    authorImage: FAKE_AUTHOR_IMAGE,
  })

  it("gives each post the video it was given for its id", () => {
    expect(context.video("chaca-3-0")).toBe(FAKE_POST_VIDEO)
  })

  it("fails with MissingPostVideoError when the post has no video", () => {
    expect(() => {
      return context.video("chaca-2-3")
    }).toThrow(MissingPostVideoError)
  })
})

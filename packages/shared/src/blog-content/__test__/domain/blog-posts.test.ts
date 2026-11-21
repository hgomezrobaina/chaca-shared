import { describe, expect, it } from "vitest"
import { BLOG_POSTS } from "../../constants/blog-posts"

describe("BLOG_POSTS", () => {
  it("has the four posts", () => {
    expect(BLOG_POSTS).toHaveLength(4)
  })

  it("sorts the posts by date, most recent first", () => {
    const dates = BLOG_POSTS.map((post) => {
      return post.date.getTime()
    })

    expect(dates).toEqual([...dates].sort((a, b) => b - a))
  })

  it("never repeats an id", () => {
    const ids = BLOG_POSTS.map((post) => {
      return post.id
    })

    expect(new Set(ids).size).toBe(ids.length)
  })

  it("links to /blog/<id>", () => {
    for (const post of BLOG_POSTS) {
      expect(post.link()).toBe(`/blog/${post.id}`)
    }
  })

  it("gives every post a title and a description in both languages", () => {
    for (const post of BLOG_POSTS) {
      expect(post.title.en.trim(), post.id).not.toBe("")
      expect(post.title.es.trim(), post.id).not.toBe("")
      expect(post.description.en.trim(), post.id).not.toBe("")
      expect(post.description.es.trim(), post.id).not.toBe("")
    }
  })
})

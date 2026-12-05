// Superficie pública del área `blog-content`: el resto del paquete la importa siempre por este barrel, nunca por
// un archivo interno (lo vigila `import/no-restricted-paths`).

export { BlogContext } from "./core/blog-context"
export { MissingPostVideoError } from "./errors/missing-post-video-error"
export { BlogPost } from "./core/blog-post"
export type { PostAuthor } from "./core/post-author"
export { BLOG_POSTS } from "./constants/blog-posts"

export {
  FAKE_AUTHOR_IMAGE,
  FAKE_POST_VIDEO,
  FAKE_POST_VIDEOS,
} from "./testing/blog-context-fixtures"

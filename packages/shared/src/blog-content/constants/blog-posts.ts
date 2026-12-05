import { BlogPost } from "../core/blog-post"
import { BENCHMARKS_POST } from "../core/posts/benchmarks-vs-faker"
import { RELEASE_2_2_POST } from "../core/posts/release-2-2"
import { RELEASE_2_3_POST } from "../core/posts/release-2-3"
import { RELEASE_3_0_POST } from "../core/posts/release-3-0"
import { WEB_EXPORT_PARAMS_POST } from "../core/posts/web-export-dataset-params"

export const BLOG_POSTS: BlogPost[] = [
  RELEASE_3_0_POST,
  BENCHMARKS_POST,
  RELEASE_2_3_POST,
  RELEASE_2_2_POST,
  WEB_EXPORT_PARAMS_POST,
]

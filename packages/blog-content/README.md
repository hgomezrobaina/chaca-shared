# @chacajs/blog-content

Los 4 posts del blog de [chaca](https://github.com/hgomezrobaina/chaca). Un único sitio en vez de
copiarlo entre `chaca-web` y `chaca-videos`. Depende de
[`@chacajs/content-model`](../content-model), [`@chacajs/docs-content`](../docs-content) (dos
posts enlazan páginas reales de la documentación) y [`@chacajs/param-definitions`](../param-definitions).

## Instalación

```bash
npm install @chacajs/blog-content
```

## Uso

```ts
import { BLOG_POSTS, BlogContext } from "@chacajs/blog-content"

// `releaseNotesVideo`/`authorImage` los provee quien consume el paquete (en chaca-web, los
// vídeos y la imagen reales de la app; en chaca-videos, un doble de prueba).
const context = new BlogContext({ releaseNotesVideo, authorImage })

const post = BLOG_POSTS.find((post) => post.id === "chaca-2-3")
const content = post?.content(context)
```

## Documentación

El spec completo de la extracción está en
[`docs/specs/finished/shared-content-library/`](../../../docs/specs/finished/shared-content-library) en la raíz del
workspace.

## Licencia

MIT

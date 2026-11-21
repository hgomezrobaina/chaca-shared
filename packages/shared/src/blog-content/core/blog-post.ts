import { DocContent, Heading, Languages, TranslationConfig } from "@chacajs/content-model"
import { BlogContext } from "./blog-context"
import { PostAuthor } from "./post-author"

interface BlogPostProps {
  id: string
  title: TranslationConfig
  description: TranslationConfig
  date: Date
  time: number
  image: string
  authorName: string
}

export abstract class BlogPost {
  readonly id: string
  readonly title: TranslationConfig
  readonly description: TranslationConfig
  readonly date: Date
  readonly time: number
  readonly image: string
  readonly authorName: string

  constructor({ id, title, description, date, time, image, authorName }: BlogPostProps) {
    this.id = id
    this.title = title
    this.description = description
    this.date = date
    this.time = time
    this.image = image
    this.authorName = authorName
  }

  titleSeo(language: Languages): string {
    return `${this.title[language]} | Chaca`
  }

  link(): string {
    return `/blog/${this.id}`
  }

  author(context: BlogContext): PostAuthor {
    return { image: context.authorImage, name: this.authorName }
  }

  headings(context: BlogContext): Heading[] {
    return this.content(context).headings()
  }

  /** Se construye al pedirlo, no al crear el post: así dos posts pueden enlazarse entre sí. */
  abstract content(context: BlogContext): DocContent
}

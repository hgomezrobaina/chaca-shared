import { Languages } from "@chacajs/content-model"
import { DocSearchItem } from "../core/doc-search-item"
import { DocContext } from "../core/base/doc-context"
import { DocSection } from "../core/base/doc-section"

interface BuildDocSearchIndexProps {
  sections: DocSection[]
  language: Languages
  context: DocContext
}

export class BuildDocSearchIndex {
  execute({ sections, language, context }: BuildDocSearchIndexProps): DocSearchItem[] {
    const items: DocSearchItem[] = []

    for (const section of sections) {
      for (const page of section.pages) {
        const location = page.location(language)

        items.push({
          title: page.title[language],
          location: location.join(" > "),
          url: page.redirect,
        })

        for (const heading of page.headings(context)) {
          items.push({
            title: heading.title[language],
            location: [...location, heading.title[language]].join(" > "),
            url: `${page.redirect}#${heading.id}`,
          })
        }
      }
    }

    return items
  }
}

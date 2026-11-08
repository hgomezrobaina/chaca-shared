import { DocSection } from "../core/base/doc-section"

interface GetDocRoutesProps {
  sections: DocSection[]
}

export class GetDocRoutes {
  execute({ sections }: GetDocRoutesProps): string[] {
    return sections.flatMap((section) => {
      return section.pages.map((page) => {
        return page.redirect
      })
    })
  }
}

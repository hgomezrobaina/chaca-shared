import { Heading } from "../blocks/heading"
import { InlineNode } from "./inline-node"
import { LinkTarget } from "./link-target"

interface PageLinkProps {
  /** Una página, o una función que la devuelve: los datos que se cargan antes que la página la usan así. */
  target: LinkTarget | (() => LinkTarget)
  text?: InlineNode[]
  /** Un encabezado, o una función que lo devuelve, por la misma razón que `target`. */
  anchor?: Heading | (() => Heading)
  newTab?: boolean
}

export class PageLink extends InlineNode {
  private readonly resolveTarget: () => LinkTarget
  readonly text: InlineNode[] | null
  private readonly resolveAnchor: (() => Heading) | null
  readonly newTab: boolean

  constructor({ target, text, anchor, newTab = false }: PageLinkProps) {
    super()
    this.resolveTarget = typeof target === "function" ? target : () => target
    this.text = text ?? null
    this.resolveAnchor = typeof anchor === "function" ? anchor : anchor ? () => anchor : null
    this.newTab = newTab
  }

  get target(): LinkTarget {
    return this.resolveTarget()
  }

  get anchor(): Heading | null {
    return this.resolveAnchor === null ? null : this.resolveAnchor()
  }

  get redirect(): string {
    if (this.anchor === null) {
      return this.target.redirect
    }

    return `${this.target.redirect}#${this.anchor.id}`
  }
}

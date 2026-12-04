interface ApiUrlBuilderProps {
  base: string
}

const TRAILING_SLASHES = /\/+$/
const LEADING_SLASHES = /^\/+/

/**
 * The URL of an API route for the examples of the documentation. The base
 * comes from the environment with or without its final slash
 * (`http://localhost:8110` or `https://api.example.com/`), so base and route
 * are joined with exactly one slash.
 */
export class ApiUrlBuilder {
  private readonly base: string

  constructor({ base }: ApiUrlBuilderProps) {
    this.base = base.replace(TRAILING_SLASHES, "")
  }

  build(route: string): string {
    return `${this.base}/api/v1/${route.replace(LEADING_SLASHES, "")}`
  }
}

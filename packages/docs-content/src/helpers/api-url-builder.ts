interface ApiUrlBuilderProps {
  base: string
}

export class ApiUrlBuilder {
  private readonly base: string

  constructor({ base }: ApiUrlBuilderProps) {
    this.base = base
  }

  build(route: string): string {
    return `${this.base}api/v1/${route}`
  }
}

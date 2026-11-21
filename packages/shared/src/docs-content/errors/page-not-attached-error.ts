export class PageNotAttachedError extends Error {
  constructor(slug: string) {
    super(`The documentation page "${slug}" does not belong to any section yet`)
  }
}

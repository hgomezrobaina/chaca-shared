export class MissingPostVideoError extends Error {
  constructor(postId: string) {
    super(`The blog context has no video for the post "${postId}"`)
  }
}

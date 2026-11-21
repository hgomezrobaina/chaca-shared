// Public, unauthenticated playground endpoints hit by the "Try Route" widgets in
// the API docs. They mirror the real `api/v1` routes but require no API key.
const PREFIX = "api/v1/playground"

export const PLAYGROUND_ROUTES = {
  SCHEMA: `${PREFIX}/schema`,
  SCHEMA_TRANSFORM: `${PREFIX}/schema/transform`,
  DATASET: `${PREFIX}/dataset`,
  DATASET_TRANSFORM: `${PREFIX}/dataset/transform`,
  MODULE: `${PREFIX}/module`,
} as const

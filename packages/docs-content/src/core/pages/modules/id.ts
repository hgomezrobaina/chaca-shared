import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { CUID_CODE } from "./id/domain/cuid"
import { MONGODB_ID_CODE } from "./id/domain/mongo-id"
import { NANOID_CODE, NANOID_PARAMS } from "./id/domain/nanoid"
import { ULID_CODE } from "./id/domain/ulid"
import { UUID_CODE } from "./id/domain/uuid"

export const UUID = new Heading({
  level: HeadingLevel.Two,
  id: "uuid",
  title: { en: "uuid", es: "uuid" },
  code: true,
})

export const MONGODB_ID = new Heading({
  level: HeadingLevel.Two,
  id: "mongodb_id",
  title: { en: "mongodbId", es: "mongodbId" },
  code: true,
})

export const NANOID = new Heading({
  level: HeadingLevel.Two,
  id: "nanoid",
  title: { en: "nanoid", es: "nanoid" },
  code: true,
})

export const CUID = new Heading({
  level: HeadingLevel.Two,
  id: "cuid",
  title: { en: "cuid", es: "cuid" },
  code: true,
})

export const ULID = new Heading({
  level: HeadingLevel.Two,
  id: "ulid",
  title: { en: "ulid", es: "ulid" },
  code: true,
})

export class IdPage extends ModulePage {
  constructor() {
    super({ slug: "id", apiId: "id", title: { en: "Id", es: "Id" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: UUID, code: UUID_CODE, params: [] }),
      ...this.method({ heading: MONGODB_ID, code: MONGODB_ID_CODE, params: [] }),
      ...this.method({ heading: NANOID, code: NANOID_CODE, params: NANOID_PARAMS }),
      ...this.method({ heading: CUID, code: CUID_CODE, params: [] }),
      ...this.method({ heading: ULID, code: ULID_CODE, params: [] }),
    ])
  }
}

export const ID = new IdPage()

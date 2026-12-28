import { Cuid } from "./cuid"
import { MongodbId } from "./mongodb-id"
import { Nanoid } from "./nanoid"
import { Ulid } from "./ulid"
import { Uuid } from "./uuid"
import { ModuleSection } from "../../module-section"

export class IdSection extends ModuleSection {
  constructor() {
    super({
      name: "Id",
      id: "id",
      method: "id",
      constants: [],
      options: [new Cuid(), new MongodbId(), new Nanoid(), new Ulid(), new Uuid()],
    })
  }
}

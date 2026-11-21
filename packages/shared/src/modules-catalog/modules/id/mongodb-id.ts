import { modules } from "chaca"
import { Module } from "../../module"
import { ModuleArguments } from "../../module-arguments"
import { ModuleValue } from "../../module-value"

export class MongodbId extends Module {
  constructor() {
    super({
      name: "Mongodb Id",
      id: "mongodb_id",
      method: "mongodbId",
    })
  }

  generate(args: ModuleArguments): ModuleValue {
    return modules.id.mongodbId()
  }
}

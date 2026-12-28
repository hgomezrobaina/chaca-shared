import { Cron } from "./cron"
import { DirectoryPath } from "./directory-path"
import { FileExt } from "./file-ext"
import { Filename } from "./filename"
import { FilePath } from "./file-path"
import { MimeType } from "./mime-type"
import { Semver } from "./semver"
import { ModuleSection } from "../../module-section"

export class SystemSection extends ModuleSection {
  constructor() {
    super({
      name: "System",
      id: "system",
      method: "system",
      constants: ["fileExtensions", "mimeTypes"],
      options: [
        new Cron(),
        new DirectoryPath(),
        new FileExt(),
        new Filename(),
        new FilePath(),
        new MimeType(),
        new Semver(),
      ],
    })
  }
}

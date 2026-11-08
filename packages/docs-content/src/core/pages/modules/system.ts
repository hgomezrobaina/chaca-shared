import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { CRON_CODE, CRON_PARAMS } from "./system/domain/cron"
import { DIRECTORY_PATH_CODE } from "./system/domain/directory-path"
import { FILE_EXT_CODE } from "./system/domain/file-ext"
import { FILE_PATH_CODE } from "./system/domain/file-path"
import { FILENAME_CODE, FILENAME_PARAMS } from "./system/domain/filename"
import { MIME_TYPE_CODE } from "./system/domain/mime-type"

export const MIME_TYPE = new Heading({
  level: HeadingLevel.Two,
  id: "mime_type",
  title: { en: "mimeType", es: "mimeType" },
  code: true,
})

export const FILE_EXT = new Heading({
  level: HeadingLevel.Two,
  id: "file_ext",
  title: { en: "fileExt", es: "fileExt" },
  code: true,
})

export const FILENAME = new Heading({
  level: HeadingLevel.Two,
  id: "filename",
  title: { en: "filename", es: "filename" },
  code: true,
})

export const FILE_PATH = new Heading({
  level: HeadingLevel.Two,
  id: "file_path",
  title: { en: "filePath", es: "filePath" },
  code: true,
})

export const DIRECTORY_PATH = new Heading({
  level: HeadingLevel.Two,
  id: "directory_path",
  title: { en: "directoryPath", es: "directoryPath" },
  code: true,
})

export const CRON = new Heading({
  level: HeadingLevel.Two,
  id: "cron",
  title: { en: "cron", es: "cron" },
  code: true,
})

export class SystemPage extends ModulePage {
  constructor() {
    super({ slug: "system", apiId: "system", title: { en: "System", es: "System" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: MIME_TYPE, code: MIME_TYPE_CODE, params: [] }),
      ...this.method({ heading: FILE_EXT, code: FILE_EXT_CODE, params: [] }),
      ...this.method({ heading: FILENAME, code: FILENAME_CODE, params: FILENAME_PARAMS }),
      ...this.method({ heading: FILE_PATH, code: FILE_PATH_CODE, params: [] }),
      ...this.method({ heading: DIRECTORY_PATH, code: DIRECTORY_PATH_CODE, params: [] }),
      ...this.method({ heading: CRON, code: CRON_CODE, params: CRON_PARAMS }),
    ])
  }
}

export const SYSTEM = new SystemPage()

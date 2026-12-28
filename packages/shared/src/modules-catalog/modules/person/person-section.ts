import { FirstName } from "./first-name"
import { FullName } from "./full-name"
import { Gender } from "./gender"
import { JobArea } from "./job-area"
import { JobLevel } from "./job-level"
import { Language } from "./language"
import { LastName } from "./last-name"
import { Prefix } from "./prefix"
import { Sex } from "./sex"
import { ZodiacSign } from "./zodiac-sign"
import { ModuleSection } from "../../module-section"

export class PersonSection extends ModuleSection {
  constructor() {
    super({
      name: "Person",
      id: "person",
      method: "person",
      constants: [
        "jobLevels",
        "jobAreas",
        "genders",
        "names",
        "languages",
        "prefixes",
        "zodiacSigns",
        "sexs",
      ],
      options: [
        new FirstName(),
        new FullName(),
        new Gender(),
        new JobArea(),
        new JobLevel(),
        new Language(),
        new LastName(),
        new Prefix(),
        new Sex(),
        new ZodiacSign(),
      ],
    })
  }
}

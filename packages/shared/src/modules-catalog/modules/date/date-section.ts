import { Anytime } from "./anytime"
import { Between } from "./between"
import { Birthdate } from "./birthdate"
import { Future } from "./future"
import { Month } from "./month"
import { Past } from "./past"
import { Soon } from "./soon"
import { TimeAgo } from "./time-ago"
import { Weekday } from "./weekday"
import { ModuleSection } from "../../module-section"

export class DateSection extends ModuleSection {
  constructor() {
    super({
      name: "Date",
      id: "date",
      method: "date",
      constants: ["weekDays", "months"],
      options: [
        new Anytime(),
        new Between(),
        new Birthdate(),
        new Future(),
        new Month(),
        new Past(),
        new Soon(),
        new TimeAgo(),
        new Weekday(),
      ],
    })
  }
}

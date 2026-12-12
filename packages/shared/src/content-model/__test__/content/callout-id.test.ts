import { describe, expect, it } from "vitest"
import { Danger } from "../../content/blocks/danger"
import { Info } from "../../content/blocks/info"
import { Tip } from "../../content/blocks/tip"
import { Warning } from "../../content/blocks/warning"

const TITLE = { en: "Title", es: "Título" }

describe("callout id", () => {
  it("keeps the id of a warning", () => {
    const warning = new Warning({ title: TITLE, blocks: [], id: "limit-warning" })

    expect(warning.id).toBe("limit-warning")
  })

  it("keeps the id of a danger", () => {
    const danger = new Danger({ title: TITLE, blocks: [], id: "past-due-banner" })

    expect(danger.id).toBe("past-due-banner")
  })

  it("keeps the id of a tip", () => {
    const tip = new Tip({ title: TITLE, blocks: [], id: "usage-tip" })

    expect(tip.id).toBe("usage-tip")
  })

  it("keeps the id of an info", () => {
    const info = new Info({ blocks: [], id: "usage-info" })

    expect(info.id).toBe("usage-info")
  })

  it("has a null id when none is given", () => {
    const callouts = [
      new Warning({ title: TITLE, blocks: [] }),
      new Danger({ title: TITLE, blocks: [] }),
      new Tip({ title: TITLE, blocks: [] }),
      new Info({ blocks: [] }),
    ]

    expect(callouts.map((callout) => callout.id)).toEqual([null, null, null, null])
  })
})

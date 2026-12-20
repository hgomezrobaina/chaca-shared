import { LegalHolder } from "./legal-holder"

interface LegalContextProps {
  holder: LegalHolder
}

export class LegalContext {
  readonly holder: LegalHolder

  constructor({ holder }: LegalContextProps) {
    this.holder = holder
  }
}

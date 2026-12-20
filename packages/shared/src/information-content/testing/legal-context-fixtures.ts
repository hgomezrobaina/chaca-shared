import { LegalContext } from "../core/legal-context"

/** El contexto que las pruebas usan en lugar del real: los datos del titular son de mentira. */
export const FAKE_LEGAL_CONTEXT = new LegalContext({
  holder: {
    fullName: "Ana Prueba García",
    taxId: "00000000T",
    address: "Calle Falsa 123, 28000 Madrid, España",
    email: "privacy@chaca.run",
  },
})

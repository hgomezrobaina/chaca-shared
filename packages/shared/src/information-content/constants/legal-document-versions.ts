import { LegalDocumentId } from "./legal-document-id"

/**
 * La versión vigente de cada documento legal, como fecha `AAAA-MM-DD`. Se cambia a mano cuando el
 * texto cambia en el fondo: el servidor guarda la de Términos y Privacidad al registrarse una cuenta.
 */
export const LEGAL_DOCUMENT_VERSIONS: Record<LegalDocumentId, string> = {
  [LegalDocumentId.LegalNotice]: "2026-12-20",
  [LegalDocumentId.Terms]: "2026-12-20",
  [LegalDocumentId.Privacy]: "2026-12-20",
  [LegalDocumentId.Cookies]: "2026-12-20",
  [LegalDocumentId.Refunds]: "2026-12-20",
  [LegalDocumentId.AcceptableUse]: "2026-12-20",
  [LegalDocumentId.Subprocessors]: "2026-12-20",
}

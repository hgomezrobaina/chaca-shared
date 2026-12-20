// Superficie pública del área `information-content`: el resto del paquete la importa siempre por este barrel,
// nunca por un archivo interno (lo vigila `import/no-restricted-paths`).

export { InformationPage } from "./core/information-page"
export type { InformationPageProps } from "./core/information-page"
export { LegalDocument } from "./core/legal-document"
export { LegalContext } from "./core/legal-context"
export type { LegalHolder } from "./core/legal-holder"
export { LegalDocumentId } from "./constants/legal-document-id"
export { LEGAL_DOCUMENT_VERSIONS } from "./constants/legal-document-versions"
export {
  ABOUT_PAGE,
  ACCEPTABLE_USE_DOCUMENT,
  COOKIES_DOCUMENT,
  LEGAL_NOTICE_DOCUMENT,
  PRIVACY_DOCUMENT,
  REFUNDS_DOCUMENT,
  SUBPROCESSORS_DOCUMENT,
  TERMS_DOCUMENT,
} from "./constants/information-pages"
export { FAKE_LEGAL_CONTEXT } from "./testing/legal-context-fixtures"

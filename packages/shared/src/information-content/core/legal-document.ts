import { LegalDocumentId } from "../constants/legal-document-id"
import { LEGAL_DOCUMENT_VERSIONS } from "../constants/legal-document-versions"
import { InformationPage, InformationPageProps } from "./information-page"

interface LegalDocumentProps {
  page: InformationPageProps
  documentId: LegalDocumentId
}

export abstract class LegalDocument extends InformationPage {
  readonly documentId: LegalDocumentId

  constructor({ page, documentId }: LegalDocumentProps) {
    super(page)
    this.documentId = documentId
  }

  /** La versión vigente del documento, `AAAA-MM-DD`: también es la fecha de su última actualización. */
  get version(): string {
    return LEGAL_DOCUMENT_VERSIONS[this.documentId]
  }
}

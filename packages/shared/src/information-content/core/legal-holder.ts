/** Quien responde de la web ante la ley. Lo da la app: el paquete no lleva datos personales. */
export interface LegalHolder {
  fullName: string
  taxId: string
  address: string
  email: string
}

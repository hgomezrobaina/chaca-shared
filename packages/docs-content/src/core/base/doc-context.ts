import { LinkTarget } from "@chacajs/content-model"
import { ApiUrlBuilder } from "../../helpers/api-url-builder"

interface DocContextProps {
  urls: ApiUrlBuilder
  /**
   * El destino de "contáctanos" — una pantalla de la app que el paquete no puede conocer, porque
   * envuelve una ruta propia de quien lo consume. `LinkTarget` es estructural a propósito: la
   * implementación real la pone `chaca-web` (`AppRouteTarget`).
   */
  contactUs: LinkTarget
}

/**
 * Lo que una página necesita saber del entorno para pintarse y que no vive en ella: hoy, dónde está
 * la API y a dónde lleva "contáctanos". Se lo da quien pide el contenido, así que el dominio no lee
 * configuración.
 */
export class DocContext {
  readonly urls: ApiUrlBuilder
  readonly contactUs: LinkTarget

  constructor({ urls, contactUs }: DocContextProps) {
    this.urls = urls
    this.contactUs = contactUs
  }
}

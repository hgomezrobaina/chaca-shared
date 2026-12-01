import { COLOR_MODE, THEME_PREFERENCE, isThemePreference, resolveColorMode } from "./color-mode"

const DARK_QUERY = "(prefers-color-scheme: dark)"
const DARK_CLASS = "dark"
const SWITCHING_CLASS = "theme-switching"

interface MediaQueryListLike {
  matches: boolean
  addEventListener(type: "change", listener: () => void): void
  removeEventListener(type: "change", listener: () => void): void
}

/** Lo que el controlador necesita del navegador. Se inyecta para poder probarlo sin DOM. */
export interface ThemeEnvironment {
  root: {
    classList: { toggle(name: string, force?: boolean): boolean; remove(name: string): void }
  }
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">
  matchMedia(query: string): MediaQueryListLike
  nextFrame(callback: () => void): void
}

interface Props {
  /** La clave de `localStorage` donde se cachea la preferencia. */
  storageKey: string
  environment?: ThemeEnvironment
}

type Listener = (state: { preference: THEME_PREFERENCE; colorMode: COLOR_MODE }) => void

/** Sin almacenamiento (cookies bloqueadas, modo privado): el tema sigue funcionando, sin caché. */
function safeStorage(): ThemeEnvironment["storage"] {
  const noStorage: ThemeEnvironment["storage"] = {
    getItem: () => null,
    setItem: () => undefined,
    removeItem: () => undefined,
  }

  try {
    return window.localStorage ?? noStorage
  } catch {
    return noStorage
  }
}

function browserEnvironment(): ThemeEnvironment {
  return {
    root: document.documentElement,
    storage: safeStorage(),
    matchMedia: (query) => window.matchMedia(query),
    nextFrame: (callback) => window.requestAnimationFrame(() => callback()),
  }
}

/**
 * Aplica el tema: pone o quita la clase `dark` en `<html>`, sigue al sistema mientras la
 * preferencia sea `SYSTEM` y cachea la preferencia para que la próxima carga no parpadee.
 */
export class ThemeController {
  private readonly storageKey: string
  private readonly environment: ThemeEnvironment
  private readonly systemQuery: MediaQueryListLike
  private readonly listeners = new Set<Listener>()
  private currentPreference: THEME_PREFERENCE
  private currentColorMode: COLOR_MODE
  private started = false

  constructor({ storageKey, environment }: Props) {
    this.storageKey = storageKey
    this.environment = environment ?? browserEnvironment()
    this.systemQuery = this.environment.matchMedia(DARK_QUERY)
    this.currentPreference = this.readCache()
    this.currentColorMode = this.resolve(this.currentPreference)
  }

  get preference(): THEME_PREFERENCE {
    return this.currentPreference
  }

  get colorMode(): COLOR_MODE {
    return this.currentColorMode
  }

  /** Aplica la preferencia cacheada y empieza a escuchar los cambios del sistema. */
  start(): void {
    if (this.started) {
      return
    }

    this.started = true
    this.systemQuery.addEventListener("change", this.onSystemChange)
    this.apply({ preference: this.currentPreference })
  }

  stop(): void {
    this.started = false
    this.systemQuery.removeEventListener("change", this.onSystemChange)
  }

  /** Cambia la preferencia, la aplica en el acto y la cachea. */
  changePreference(preference: THEME_PREFERENCE): void {
    this.apply({ preference })
    this.writeCache(() => this.environment.storage.setItem(this.storageKey, preference))
  }

  /** Cierre de sesión: borra la caché y vuelve a seguir al sistema. */
  reset(): void {
    this.apply({ preference: THEME_PREFERENCE.SYSTEM })
    this.writeCache(() => this.environment.storage.removeItem(this.storageKey))
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  private readonly onSystemChange = (): void => {
    if (this.currentPreference === THEME_PREFERENCE.SYSTEM) {
      this.apply({ preference: this.currentPreference })
    }
  }

  /** Guardar o borrar la caché nunca debe impedir que el tema cambie. */
  private writeCache(write: () => void): void {
    try {
      write()
    } catch {
      // Cuota llena o almacenamiento bloqueado: el tema ya se aplicó, solo falta la caché.
    }
  }

  private readCache(): THEME_PREFERENCE {
    let cached: string | null = null

    try {
      cached = this.environment.storage.getItem(this.storageKey)
    } catch {
      cached = null
    }

    // Un valor que no es de este enum (el "dark"/"light" del ThemeProvider viejo) se ignora.
    return isThemePreference(cached) ? cached : THEME_PREFERENCE.SYSTEM
  }

  private resolve(preference: THEME_PREFERENCE): COLOR_MODE {
    return resolveColorMode({ preference, systemPrefersDark: this.systemQuery.matches })
  }

  private apply({ preference }: { preference: THEME_PREFERENCE }): void {
    const colorMode = this.resolve(preference)
    const changed = colorMode !== this.currentColorMode

    this.currentPreference = preference
    this.currentColorMode = colorMode

    if (changed) {
      this.paint(colorMode)
    } else {
      this.environment.root.classList.toggle(DARK_CLASS, colorMode === COLOR_MODE.DARK)
    }

    this.listeners.forEach((listener) => listener({ preference, colorMode }))
  }

  /** Cambia la clase sin que los colores de toda la página se animen de golpe. */
  private paint(colorMode: COLOR_MODE): void {
    const { root, nextFrame } = this.environment

    root.classList.toggle(SWITCHING_CLASS, true)
    root.classList.toggle(DARK_CLASS, colorMode === COLOR_MODE.DARK)
    nextFrame(() => root.classList.remove(SWITCHING_CLASS))
  }
}

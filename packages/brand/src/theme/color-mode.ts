export enum COLOR_MODE {
  LIGHT = "light",
  DARK = "dark",
}

/** La preferencia de tema de una cuenta. Los valores son los mismos que guarda el servidor. */
export enum THEME_PREFERENCE {
  SYSTEM = "SYSTEM",
  LIGHT = "LIGHT",
  DARK = "DARK",
}

interface ResolveColorModeProps {
  preference: THEME_PREFERENCE
  systemPrefersDark: boolean
}

/** El modo de color que se pinta para una preferencia, dado lo que pide el sistema operativo. */
export function resolveColorMode({
  preference,
  systemPrefersDark,
}: ResolveColorModeProps): COLOR_MODE {
  if (preference === THEME_PREFERENCE.LIGHT) {
    return COLOR_MODE.LIGHT
  }

  if (preference === THEME_PREFERENCE.DARK) {
    return COLOR_MODE.DARK
  }

  return systemPrefersDark ? COLOR_MODE.DARK : COLOR_MODE.LIGHT
}

export function isThemePreference(value: string | null): value is THEME_PREFERENCE {
  return Object.values(THEME_PREFERENCE).some((preference) => preference === value)
}

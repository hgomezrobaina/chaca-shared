import { COLOR_MODE, THEME_PREFERENCE } from "../theme/color-mode"

interface Props {
  storageKey: string
}

/**
 * El script que corre antes de pintar: lee la preferencia cacheada, resuelve el modo de color y
 * pone o quita `.dark` en `<html>`. Es la misma lógica que `resolveColorMode`; un test los
 * compara caso por caso.
 *
 * También borra la clave `theme` del `ThemeProvider` anterior, que guardaba `"dark"` y `"light"`.
 */
export function buildAntiFlickerScript({ storageKey }: Props): string {
  const valid = JSON.stringify(Object.values(THEME_PREFERENCE))

  return [
    "(function(){try{",
    "var d=document.documentElement;",
    "var p=null;",
    `try{localStorage.removeItem("theme");p=localStorage.getItem(${JSON.stringify(storageKey)})}catch(e){}`,
    `if(${valid}.indexOf(p)===-1){p=${JSON.stringify(THEME_PREFERENCE.SYSTEM)}}`,
    `var s=false;try{s=window.matchMedia("(prefers-color-scheme: dark)").matches}catch(e){}`,
    `var m=p===${JSON.stringify(THEME_PREFERENCE.LIGHT)}?${JSON.stringify(COLOR_MODE.LIGHT)}:`,
    `p===${JSON.stringify(THEME_PREFERENCE.DARK)}?${JSON.stringify(COLOR_MODE.DARK)}:`,
    `s?${JSON.stringify(COLOR_MODE.DARK)}:${JSON.stringify(COLOR_MODE.LIGHT)};`,
    `d.classList.toggle("dark",m===${JSON.stringify(COLOR_MODE.DARK)});`,
    "}catch(e){}})();",
  ].join("")
}

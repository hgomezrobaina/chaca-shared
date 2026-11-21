export const HSL_CODE = `
modules.color.hsl({ format: 'css' }) // hsl(0deg, 100%, 80%)
modules.color.hsl({ format: 'css', includeAlpha: true }) // hsl(0deg 100% 50% / 0.5)
modules.color.hsl({ format: 'binary' }) // (8-32 bits) x 3
modules.color.hsl({ format: 'binary', includeAlpha: true }) // (8-32 bits) x 4
`

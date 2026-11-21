export const RGB_CODE = `
modules.color.rgb({ prefix: '#' }) // '#ffffFF'
modules.color.rgb({ casing: 'upper' }) // '0xFFFFFF'
modules.color.rgb({ casing: 'lower' }) // '0xffffff'
modules.color.rgb({ prefix: '#', casing: 'lower' }) // '#ffffff'
modules.color.rgb({ format: 'hex', casing: 'lower' }) // '#ffffff'
modules.color.rgb({ format: 'css' }) // 'rgb(255, 0, 0)'
modules.color.rgb({ format: 'binary' }) // '10000000 00000000 11111111'
`

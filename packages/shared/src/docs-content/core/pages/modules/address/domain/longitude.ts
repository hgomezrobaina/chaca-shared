export const LONGITUDE_CODE = `
modules.address.longitude() // -30.9501
modules.address.longitude({ max: 10 }) // 5.7225
modules.address.longitude({ max: 10, min: -10 }) // -9.6273
modules.address.longitude({ max: 10, min: -10, precision: 5 }) // 2.68452
`

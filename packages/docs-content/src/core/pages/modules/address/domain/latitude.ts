export const LATITUDE_CODE = `
modules.address.latitude() // -30.9501
modules.address.latitude({ max: 10 }) // 5.7225
modules.address.latitude({ max: 10, min: -10 }) // -9.6273
modules.address.latitude({ max: 10, min: -10, precision: 5 }) // 2.68452
`

export const AMOUNT_CODE = `
modules.finance.amount()// '$6170.87'
modules.finance.amount({ min: 0, max: 1000 }) // '$5.53'
modules.finance.amount({ min: 0, max: 1000, symbol: '€', precision: 0 }) // '€5'
`

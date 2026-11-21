export const CRON_CODE = `
modules.system.cron() // '45 23 * * 6'
modules.system.cron({ includeYear: true }) // '45 23 * * 6 2067'
modules.system.cron({ includeYear: false }) // '45 23 * * 6'
modules.system.cron({ includeNonStandard: false }) // '45 23 * * 6'
modules.system.cron({ includeNonStandard: true }) // '@yearly'
`

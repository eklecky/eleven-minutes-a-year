import { civil, weekday } from './julian'
import { DAY0_JDN } from './tekufot'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// astronomy-engine misreads years before 100, so the site starts there.
export const MIN_YEAR = 100
export const MAX_YEAR = 4000

/** Outside these years, measured equinoxes are labeled approximate. */
export const isApproximate = (year: number) => year < 1700 || year > 2200

export function longDate(jdn: number): string {
  const { year, month, day } = civil(jdn)
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

export const weekdayName = (jdn: number) => WEEKDAYS[weekday(jdn)]
export const calendarName = (jdn: number) => `${civil(jdn).calendar} calendar`

/** Civil date and clock time (Jerusalem mean time) of a tekufah, given in days since day 0. */
export function clock(t: number): { jdn: number; time: string } {
  // Day 0 began at 18:00, so shifting by 0.75 makes the days start at midnight.
  const minutes = Math.round((t + 0.75) * 1440)
  const jdn = DAY0_JDN - 1 + Math.floor(minutes / 1440)
  const ofDay = minutes % 1440
  const hour = Math.floor(ofDay / 60)
  const time = `${hour % 12 || 12}:${String(ofDay % 60).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`
  return { jdn, time }
}

export const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`

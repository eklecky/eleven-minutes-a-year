import { MIN_YEAR } from './dates'
import { isLeap, passover } from './events'

export interface PassoverPoint {
  year: number
  date: number // JDN
  days: number // after the measured spring equinox
  leap: boolean // a leap month was added just before this Passover
}

export function passoverPoint(year: number): PassoverPoint {
  const { date, daysAfterTekufah } = passover(year, 'measured')
  return { year, date, days: daysAfterTekufah, leap: isLeap(year + 3760) }
}

/** The 19 Passovers of the calendar cycle that a civil year belongs to. */
export function passoverCycle(year: number): PassoverPoint[] {
  const first = year - ((year + 3759) % 19)
  return Array.from({ length: 19 }, (_, i) => first + i)
    .filter((y) => y >= MIN_YEAR)
    .map(passoverPoint)
}

import { weekday } from './julian'
import { DAY0_JDN, MOLAD_TOHU, MONTH, PARTS_PER_DAY, tekufah } from './tekufot'
import type { YearLength } from './tekufot'

const dayOf = (days: number) => DAY0_JDN + Math.floor(days)

/** JDN of the Wednesday the blessing is said, or null if none that year. */
export function birkatHachamah(gYear: number, length: YearLength): number | null {
  if (length === 'measured') return null // never returns to the same weekday and hour
  const cycle = length === 'shmuel' ? 28 : 689472
  if ((gYear + 3759) % cycle !== 0) return null
  return dayOf(tekufah(gYear, 'nisan', length))
}

/** Diaspora v'ten tal umatar. `evening` is the civil date whose night begins the 60th day. */
export function talUmatar(gYear: number, length: YearLength) {
  const day60 = dayOf(tekufah(gYear, 'tishrei', length)) + 59
  const evening = day60 - 1
  const firstSaid = weekday(evening) === 5 ? evening + 1 : evening // not said Friday night
  return { evening, firstSaid }
}

export const isLeap = (y: number) => (7 * y + 1) % 19 < 7

/** 1 Tishrei of a Jewish year, in days since day 0, with the four postponements. */
export function roshHashanah(y: number): number {
  const molad = MOLAD_TOHU + Math.floor((235 * y - 234) / 19) * MONTH
  let day = Math.floor(molad / PARTS_PER_DAY)
  const parts = molad % PARTS_PER_DAY
  const dow = (day + 1) % 7 // 0 = Sunday
  if (
    parts >= 18 * 1080 ||
    (dow === 2 && parts >= 9 * 1080 + 204 && !isLeap(y)) ||
    (dow === 1 && parts >= 15 * 1080 + 589 && isLeap(y - 1))
  ) day++
  if ([0, 3, 5].includes((day + 1) % 7)) day++
  return day
}

/** 15 Nisan of the fixed calendar, and how long after the chosen spring tekufah it falls. */
export function passover(gYear: number, length: YearLength) {
  const date = DAY0_JDN + roshHashanah(gYear + 3761) - 163
  return { date, daysAfterTekufah: date - dayOf(tekufah(gYear, 'nisan', length)) }
}
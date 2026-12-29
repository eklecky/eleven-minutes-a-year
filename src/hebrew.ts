import { roshHashanah } from './events'
import { DAY0_JDN } from './tekufot'

// Own arithmetic instead of Intl: ICU 77 and older gets parts of 5806 a day wrong.

/** Hebrew date of a civil day's daytime, such as "15 Nisan 5787". */
export function hebrewDate(jdn: number): string {
  const day = jdn - DAY0_JDN
  let year = Math.floor(day / 365.2468) + 2
  while (roshHashanah(year) > day) year--

  const length = roshHashanah(year + 1) - roshHashanah(year)
  const months: [string, number][] = [
    ['Tishrei', 30],
    ['Cheshvan', length % 10 === 5 ? 30 : 29],
    ['Kislev', length % 10 === 3 ? 29 : 30],
    ['Tevet', 29],
    ['Shevat', 30],
    ...(length > 380
      ? ([['Adar I', 30], ['Adar II', 29]] as [string, number][])
      : ([['Adar', 29]] as [string, number][])),
    ['Nisan', 30], ['Iyar', 29], ['Sivan', 30], ['Tammuz', 29], ['Av', 30], ['Elul', 29],
  ]
  let left = day - roshHashanah(year)
  for (const [name, days] of months) {
    if (left < days) return `${left + 1} ${name} ${year}`
    left -= days
  }
  throw new Error(`No Hebrew date for ${jdn}`)
}

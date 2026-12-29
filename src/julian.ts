// Days are Julian Day Numbers (JDN): one integer per civil day.

/** Civil date of a JDN: Julian before 15 Oct 1582, Gregorian from then on. */
export function civil(jdn: number) {
  const gregorian = jdn >= 2299161
  const f = jdn + 1401 +
    (gregorian ? Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38 : 0)
  const e = 4 * f + 3
  const h = 5 * Math.floor((e % 1461) / 4) + 2
  const day = Math.floor((h % 153) / 5) + 1
  const month = ((Math.floor(h / 153) + 2) % 12) + 1
  const year = Math.floor(e / 1461) - 4716 + Math.floor((14 - month) / 12)
  return { year, month, day, calendar: gregorian ? 'Gregorian' : 'Julian' }
}

export function format(jdn: number): string {
  const { year, month, day } = civil(jdn)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${year}-${pad(month)}-${pad(day)}`
}

/** 0 = Sunday ... 6 = Saturday */
export const weekday = (jdn: number) => (jdn + 1) % 7


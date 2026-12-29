import { MAX_YEAR, MIN_YEAR } from './dates'
import { tekufah } from './tekufot'

/** Days from the measured spring equinox to each traditional spring tekufah. */
export function drift(year: number) {
  const equinox = tekufah(year, 'nisan', 'measured')
  return {
    year,
    shmuel: tekufah(year, 'nisan', 'shmuel') - equinox,
    ravAdda: tekufah(year, 'nisan', 'ravAdda') - equinox,
  }
}

/** One point every 20 years: the lines are nearly straight. */
export function driftSeries() {
  const points = []
  for (let year = MIN_YEAR; year <= MAX_YEAR; year += 20) points.push(drift(year))
  return points
}

/** First Birkat HaChamah year at or after the given one, by Shmuel's 28-year cycle. */
export const nextBirkatYear = (year: number) => year + ((28 - ((year + 3759) % 28)) % 28)

import { MAX_YEAR, MIN_YEAR } from './dates'
import type { YearLength } from './tekufot'

export interface Choice {
  year: number
  length: YearLength
}

// The names used in addresses, such as ?year=2037&by=rav-adda
const NAMES: Record<YearLength, string> = {
  shmuel: 'shmuel',
  ravAdda: 'rav-adda',
  measured: 'measured',
}

/** The address for a choice. */
export const toSearch = ({ year, length }: Choice) => `?year=${year}&by=${NAMES[length]}`

/** Reads a choice from an address. Anything missing or invalid falls back to the default. */
export function fromSearch(search: string, fallback: Choice): Choice {
  const params = new URLSearchParams(search)
  const year = Number(params.get('year'))
  const by = params.get('by')
  const length = (Object.keys(NAMES) as YearLength[]).find((key) => NAMES[key] === by)
  return {
    year: Number.isInteger(year) && year >= MIN_YEAR && year <= MAX_YEAR ? year : fallback.year,
    length: length ?? fallback.length,
  }
}

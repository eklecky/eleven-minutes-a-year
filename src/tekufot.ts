import { Seasons } from 'astronomy-engine'

export type YearLength = 'shmuel' | 'ravAdda' | 'measured'
export type Season = 'nisan' | 'tishrei'

// 1 day = 25,920 chalakim; 1 chelek = 76 rega'im. Integers, so no rounding.
export const PARTS_PER_DAY = 25920
export const MONTH = 29 * PARTS_PER_DAY + 12 * 1080 + 793 // mean lunar month
export const MOLAD_TOHU = 5 * 1080 + 204 // first molad, chalakim into day 0
const REGAIM = 76
const DAY = PARTS_PER_DAY * REGAIM

// Day 0 began at 18:00 Jerusalem mean time; its daytime was 7 Oct 3761 BCE (Julian).
export const DAY0_JDN = 347998
const DAY0_START_JD = DAY0_JDN - 0.75
const JERUSALEM_LONGITUDE = 35.235

const moladNisan1 = MOLAD_TOHU + 6 * MONTH
const GAP = 9 * 1080 + 642 // 9h 642p

const ARITHMETIC = {
  shmuel: { epoch: (moladNisan1 - 7 * PARTS_PER_DAY - GAP) * REGAIM, year: 365.25 * DAY },
  ravAdda: { epoch: (moladNisan1 - GAP) * REGAIM, year: 235 * MONTH * 4 }, // 235 months / 19
}

/** Spring or autumn tekufah of a civil year, as days since day 0 began. */
export function tekufah(gYear: number, season: Season, length: YearLength): number {
  if (length === 'measured') {
    const s = Seasons(gYear)
    const t = season === 'nisan' ? s.mar_equinox : s.sep_equinox
    return 2451545 + t.ut + JERUSALEM_LONGITUDE / 360 - DAY0_START_JD
  }
  const { epoch, year } = ARITHMETIC[length]
  const elapsed = gYear + 3759 + (season === 'tishrei' ? 0.5 : 0)
  return (epoch + elapsed * year) / DAY
}
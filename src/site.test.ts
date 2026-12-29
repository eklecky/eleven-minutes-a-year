import { describe, expect, it } from 'vitest'
import { MAX_YEAR, MIN_YEAR, clock, longDate } from './dates'
import { drift, nextBirkatYear } from './drift'
import { birkatHachamah, passover } from './events'
import { hebrewDate } from './hebrew'
import { passoverCycle } from './passoverCycle'
import { tekufah } from './tekufot'
import { fromSearch, toSearch } from './urlState'

describe('hebrewDate', () => {
  it('agrees with Intl for every day from 1900 to 2100', () => {
    const intl = new Intl.DateTimeFormat('en-u-ca-hebrew', {
      day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC',
    })
    for (let jdn = 2415021; jdn < 2488070; jdn++) {
      const ms = (jdn - 2440588) * 86_400_000
      const [day, , year] = hebrewDate(jdn).replace(/Adar I+/, 'Adar').split(' ')
      if (year === '5806' || year === '5807') continue // ICU 77 or older is wrong here
      const parts = intl.formatToParts(ms)
      expect(day).toBe(parts.find((p) => p.type === 'day')!.value)
      expect(year).toBe(parts.find((p) => p.type === 'year')!.value)
    }
  })

  it('puts Passover on 15 Nisan across the whole range', () => {
    for (let year = MIN_YEAR; year <= MAX_YEAR; year++) {
      expect(hebrewDate(passover(year, 'shmuel').date)).toBe(`15 Nisan ${year + 3760}`)
    }
  })
})

describe('clock', () => {
  it("puts Shmuel's 2009 spring tekufah at Tuesday 6pm", () => {
    const { jdn, time } = clock(tekufah(2009, 'nisan', 'shmuel'))
    expect(longDate(jdn)).toBe('April 7, 2009')
    expect(time).toBe('6:00 pm')
  })

  it('puts the measured 2027 equinox on March 20', () => {
    expect(longDate(clock(tekufah(2027, 'nisan', 'measured')).jdn)).toBe('March 20, 2027')
  })
})

describe('drift', () => {
  it('grows by about eleven minutes a year for Shmuel', () => {
    const minutes = ((drift(2500).shmuel - drift(1500).shmuel) / 1000) * 1440
    expect(minutes).toBeGreaterThan(10.5)
    expect(minutes).toBeLessThan(11.5)
  })

  it('finds the next Birkat HaChamah', () => {
    expect(nextBirkatYear(2026)).toBe(2037)
    expect(nextBirkatYear(2037)).toBe(2037)
    expect(birkatHachamah(nextBirkatYear(2038), 'shmuel')).not.toBeNull()
  })
})

describe('passoverCycle', () => {
  it('covers 2017 to 2035 for any year between them', () => {
    for (const year of [2017, 2026, 2035]) {
      const cycle = passoverCycle(year)
      expect(cycle[0].year).toBe(2017)
      expect(cycle).toHaveLength(19)
      expect(cycle.filter((p) => p.leap).map((p) => p.year - 2016)).toEqual([3, 6, 8, 11, 14, 17, 19])
    }
  })

  it('moves later only after a leap month', () => {
    const cycle = passoverCycle(2026)
    for (let i = 1; i < cycle.length; i++) {
      expect(cycle[i].days > cycle[i - 1].days).toBe(cycle[i].leap)
    }
  })
})

describe('addresses', () => {
  const fallback = { year: 2026, length: 'shmuel' } as const

  it('reads back every choice it writes', () => {
    for (const length of ['shmuel', 'ravAdda', 'measured'] as const) {
      expect(fromSearch(toSearch({ year: 2037, length }), fallback)).toEqual({ year: 2037, length })
    }
  })

  it('ignores anything missing or invalid', () => {
    for (const bad of ['', '?year=50&by=nobody', '?year=9999', '?year=abc', '?year=2037.5']) {
      expect(fromSearch(bad, fallback)).toEqual(fallback)
    }
  })
})

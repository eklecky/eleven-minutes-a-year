import { describe, expect, it } from 'vitest'
import { birkatHachamah, passover, talUmatar } from './events'
import { format, weekday } from './julian'

describe('check dates', () => {
  it.each([2009, 2037])('Birkat HaChamah %i', (year) => {
    const date = birkatHachamah(year, 'shmuel')!
    expect(format(date)).toBe(`${year}-04-08`)
    expect(weekday(date)).toBe(3)
  })

  it('has no Birkat HaChamah in other years or with the measured year', () => {
    expect(birkatHachamah(2010, 'shmuel')).toBeNull()
    expect(birkatHachamah(2009, 'measured')).toBeNull()
  })

  it("v'ten tal umatar", () => {
    const y2026 = talUmatar(2026, 'shmuel')
    expect(format(y2026.evening)).toBe('2026-12-04')
    expect(format(y2026.firstSaid)).toBe('2026-12-05')
    expect(format(talUmatar(2027, 'shmuel').evening)).toBe('2027-12-05')
    expect(format(talUmatar(2026, 'measured').evening)).toBe('2026-11-20')
  })

  it('Passover 2027', () => {
    expect(format(passover(2027, 'measured').date)).toBe('2027-04-22')
  })
})

describe('Passover', () => {
  it('agrees with Intl from 1900 to 2200', () => {
    const hebrew = new Intl.DateTimeFormat('en-u-ca-hebrew', {
      month: 'long', day: 'numeric', timeZone: 'UTC',
    })
    for (let year = 1900; year <= 2200; year++) {
      if (year === 2046) continue // Node with ICU 77 or older is a day off
      const ms = (passover(year, 'shmuel').date - 2440588) * 86_400_000
      expect(hebrew.format(ms)).toBe('15 Nisan')
    }
  })

  it('2046', () => {
    expect(format(passover(2046, 'shmuel').date)).toBe('2046-04-21')
  })
})
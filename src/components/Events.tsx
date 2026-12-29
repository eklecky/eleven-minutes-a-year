import { calendarName, clock, isApproximate, longDate, plural, weekdayName } from '../dates'
import { nextBirkatYear } from '../drift'
import { birkatHachamah, passover, talUmatar } from '../events'
import { hebrewDate } from '../hebrew'
import { SOURCES } from '../sources'
import { tekufah } from '../tekufot'
import type { Season, YearLength } from '../tekufot'
import { EventRow } from './EventRow'
import { PassoverStrip } from './PassoverStrip'

interface Props {
  year: number
  length: YearLength
}

const WHOSE: Record<YearLength, { tekufah: string; year: string }> = {
  shmuel: { tekufah: 'Shmuel’s', year: 'Shmuel’s year' },
  ravAdda: { tekufah: 'Rav Adda’s', year: 'Rav Adda’s year' },
  measured: { tekufah: 'the real', year: 'the real solar year' },
}

function describeTekufah(year: number, season: Season, length: YearLength): string {
  const { jdn, time } = clock(tekufah(year, season, length))
  if (length === 'measured' && isApproximate(year)) return `about ${longDate(jdn)}`
  return `${weekdayName(jdn)}, ${longDate(jdn)}, at ${time} Jerusalem time`
}

function Birkat({ year, length }: Props) {
  const date = birkatHachamah(year, length)
  const nextYear = nextBirkatYear(year)
  const next = birkatHachamah(nextYear, 'shmuel')!

  let headline = 'No date'
  let facts: string[]
  if (date !== null) {
    headline = longDate(date)
    facts = [`${weekdayName(date)} morning, ${hebrewDate(date)}`, calendarName(date)]
  } else if (length === 'shmuel') {
    headline = `Not in ${year}`
    facts = [`Next: ${weekdayName(next)}, ${longDate(next)}`, calendarName(next)]
  } else if (length === 'ravAdda') {
    facts = ['By Rav Adda’s year the cycle takes 689,472 years, so it has never come round.']
  } else {
    facts = ['The real equinox has no cycle that returns to the same weekday and hour.']
  }

  return (
    <EventRow id="birkat-hachamah" name="Birkat HaChamah" about="The blessing on the sun’s return to its place at creation."
      headline={headline} facts={facts} sources={SOURCES.birkat}>
      <p>
        In this tradition, the first spring tekufah (the calculated equinox) fell at the beginning of
        Wednesday, the day Genesis describes the creation of the sun and moon. The Jewish day begins
        in the evening, which these calculations fix at 6 pm, so the beginning of Wednesday is Tuesday
        at 6 pm. The blessing is said the morning after the tekufah returns to that weekday and hour.
      </p>
      {length === 'shmuel' && (
        <p>
          Shmuel’s year is 52 weeks plus 1¼ days, so each spring tekufah comes 1 day and 6 hours
          later in the week. After 28 years that adds up to exactly five weeks, and the cycle
          starts over. In {year}, his spring tekufah is {describeTekufah(year, 'nisan', length)}.
        </p>
      )}
      {length === 'ravAdda' && (
        <p>
          Rav Adda’s year is a few minutes shorter, and those minutes don’t add up to whole weeks
          until 689,472 years have passed. In {year}, his spring tekufah
          is {describeTekufah(year, 'nisan', length)}.
        </p>
      )}
      {length === 'measured' && (
        <p>
          Real years vary by minutes, so the equinox drifts through the week without a repeating
          pattern. In {year} it is {describeTekufah(year, 'nisan', length)}. Counting “close
          enough” would take a new rule, and this page doesn’t invent one.
        </p>
      )}
      <p>
        So the 28-year cycle rests on two assumptions: a year of exactly 365¼ days, and a sun
        whose first season began in Nisan.
      </p>
      <p>
        <strong>What if the sun had started in Tishrei instead?</strong> The Talmud records that view of
        creation too (Rosh Hashanah 10b–11a). Shmuel’s cycle would then bring the blessing six months
        later, on {longDate(next + 182)} instead of {longDate(next)}. This is only a thought experiment:
        as far as we know, nobody has practiced it.
      </p>
    </EventRow>
  )
}

function Rain({ year, length }: Props) {
  const { evening, firstSaid } = talUmatar(year, length)
  const shift = talUmatar(year, 'shmuel').evening - evening
  const start = clock(tekufah(year, 'tishrei', length))

  const facts = [`${weekdayName(evening)} evening, going into ${hebrewDate(evening + 1)}`]
  if (firstSaid !== evening) {
    facts.push(`First said ${weekdayName(firstSaid)} night, ${longDate(firstSaid)}, since it isn’t part of the Shabbat prayers`)
  }
  if (length !== 'shmuel') {
    facts.push(shift === 0 ? 'The same as in practice'
      : `${plural(Math.abs(shift), 'day')} ${shift > 0 ? 'earlier' : 'later'} than in practice`)
  }
  facts.push(calendarName(evening))

  return (
    <EventRow id="tal-umatar" name="V’ten tal umatar" about="When the diaspora begins asking for rain."
      headline={longDate(evening)} facts={facts} sources={SOURCES.talUmatar}>
      <p>
        The Talmud has the diaspora wait until the sixtieth day from the autumn tekufah (equinox), counting the day it falls on,
        following Babylonia, where rain was needed later than in the land of Israel.
      </p>
      <ol>
        <li>By {WHOSE[length].year}, the autumn tekufah of {year} is {describeTekufah(year, 'tishrei', length)}.</li>
        {start.time.endsWith('pm') && Number.parseInt(start.time) % 12 >= 6 && (
          <li>That is after 6 pm, so it belongs to the next Jewish day.</li>
        )}
        <li>Counting the tekufah’s own day as the first, the sixtieth is {weekdayName(evening + 1)}, {longDate(evening + 1)}.</li>
        <li>The Jewish day starts in the evening, so the request begins on the night of {longDate(evening)}.</li>
      </ol>
      <p>
        In practice the count uses Shmuel’s year. The Gregorian calendar follows the sun more
        closely than he does, so the civil date slowly moves later: it falls on December 4 or 5
        now, and will move to December 5 or 6 after 2100.
      </p>
      <p>
        The timeline above measures spring, where Shmuel is about 18 days late today. In autumn he is
        only about 14 or 15 days late, because real seasons aren’t equal in length and his are.
      </p>
    </EventRow>
  )
}

interface EventsProps extends Props {
  onYearChange: (year: number) => void
}

function Pesach({ year, length, onYearChange }: EventsProps) {
  const { date, daysAfterTekufah: days } = passover(year, length)
  const position = days === 0 ? `On the day of ${WHOSE[length].tekufah} spring tekufah`
    : `${plural(Math.abs(days), 'day')} ${days > 0 ? 'after' : 'before'} ${WHOSE[length].tekufah} spring tekufah`

  return (
    <EventRow id="passover" name="Passover" about="15 Nisan, in the month of spring."
      headline={longDate(date)}
      facts={[`${weekdayName(date)}, ${hebrewDate(date)}, beginning the evening before`, position, calendarName(date)]}
      sources={SOURCES.passover}
      chart={<PassoverStrip year={year} length={length} onYearChange={onYearChange} />}>
      <p>
        <strong>Switching between Shmuel, Rav Adda and the real sun doesn’t move Passover.</strong> It
        is always 15 Nisan, and its civil date comes from counting lunar months, with a leap month
        in 7 of every 19 years to hold Nisan in the spring. What the switch changes is when spring
        begins, and so how far into it Passover falls.
      </p>
      <p>
        By {WHOSE[length].year}, spring begins {describeTekufah(year, 'nisan', length)}.
        {length === 'shmuel' && days < 0 && ' On that count, Passover comes before spring does: the leap-year pattern doesn’t follow Shmuel’s year.'}
      </p>
      <p>
        The 19-year cycle has a solar year built into it: 235 lunar months divided by 19, which is
        Rav Adda’s year. It runs about six and a half minutes long, so over the centuries Passover
        slips later against the real equinox too, more slowly than Shmuel’s dates do.
      </p>
    </EventRow>
  )
}

export function Events({ year, length, onYearChange }: EventsProps) {
  return (
    <section className="events" aria-labelledby="events-title">
      <h2 id="events-title">The dates in {year}, by {WHOSE[length].year}</h2>
      {length !== 'shmuel' && (
        <p className="note">This is a what-if. In practice, the blessing on the sun and the request for rain follow Shmuel.</p>
      )}
      {length === 'measured' && isApproximate(year) && (
        <p className="note">For years this far away, dates based on the real sun are approximate.</p>
      )}
      {year < 1000 && (
        <p className="note">These are today’s rules worked backward. The calculated calendar took its final form over the first millennium, so people living in {year} may have kept other dates.</p>
      )}
      <Birkat year={year} length={length} />
      <Rain year={year} length={length} />
      <Pesach year={year} length={length} onYearChange={onYearChange} />
    </section>
  )
}

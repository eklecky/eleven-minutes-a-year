import { useState } from 'react'
import { Events } from './components/Events'
import { Timeline } from './components/Timeline'
import { YearLengthToggle } from './components/YearLengthToggle'
import { YearPicker } from './components/YearPicker'
import type { YearLength } from './tekufot'

export default function App() {
  const [year, setYear] = useState(() => new Date().getFullYear())
  const [length, setLength] = useState<YearLength>('shmuel')

  return (
    <>
      <header className="masthead">
        <h1>Eleven Minutes a Year</h1>
       <p>
        The Talmudic sage Shmuel calculated a solar year of 365¼ days, about eleven minutes longer
        than the sun’s actual year. Those minutes have been adding up for centuries. Each of his
        seasons begins at a tekufah, his calculated equinox or solstice, and two Jewish observances
        still depend on them. Change the year length to see what moves.
      </p>
      </header>
      <div className="controls">
        <YearPicker year={year} onChange={setYear} />
        <YearLengthToggle length={length} onChange={setLength} />
      </div>
      <main>
        <Timeline year={year} length={length} onYearChange={setYear} />
        <Events year={year} length={length} onYearChange={setYear} />
      </main>
      <footer>
        <p>
          A tekufah is the start of a season: an equinox or a solstice. Traditional tekufot are
          calculated from the first Nisan; measured ones are computed
          with <a href="https://github.com/cosinekitty/astronomy">Astronomy Engine</a>. Times are
          Jerusalem mean time. Talmud translations are our own or adapted from the Koren Steinsaltz translation (William
          Davidson edition, <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC</a>),
          via <a href="https://www.sefaria.org">Sefaria</a>. This page explains the calendar and
          isn’t a guide to practice.
        </p>
      </footer>
    </>
  )
}

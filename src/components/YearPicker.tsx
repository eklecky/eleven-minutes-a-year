import { useState } from 'react'
import { MAX_YEAR, MIN_YEAR } from '../dates'

interface Props {
  year: number
  onChange: (year: number) => void
}

const inRange = (n: number) => Number.isInteger(n) && n >= MIN_YEAR && n <= MAX_YEAR

export function YearPicker({ year, onChange }: Props) {
  // What's being typed, which may not be a usable year yet. Null when not typing.
  const [draft, setDraft] = useState<string | null>(null)
  const invalid = draft !== null && !inRange(Number(draft))

  function type(text: string) {
    setDraft(text)
    if (inRange(Number(text))) onChange(Number(text))
  }

  return (
    <div className="year-picker">
      <label htmlFor="year">Year</label>
      <div className="year-field">
        <button type="button" aria-label="Previous year" disabled={year <= MIN_YEAR}
          onClick={() => onChange(year - 1)}>−</button>
        <input id="year" type="text" inputMode="numeric" autoComplete="off"
          value={draft ?? year} aria-invalid={invalid} aria-describedby="year-hint"
          onChange={(e) => type(e.target.value)}
          onBlur={() => setDraft(null)}
          onKeyDown={(e) => {
            const step = { ArrowUp: 1, ArrowDown: -1 }[e.key]
            if (!step) return
            e.preventDefault()
            setDraft(null)
            if (inRange(year + step)) onChange(year + step)
          }} />
        <button type="button" aria-label="Next year" disabled={year >= MAX_YEAR}
          onClick={() => onChange(year + 1)}>+</button>
      </div>
      <p id="year-hint" className={invalid ? 'hint' : 'hint visually-hidden'}>
        Enter a year from {MIN_YEAR} to {MAX_YEAR}.
      </p>
    </div>
  )
}

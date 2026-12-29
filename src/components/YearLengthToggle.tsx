import type { YearLength } from '../tekufot'

interface Props {
  length: YearLength
  onChange: (length: YearLength) => void
}

const OPTIONS: { value: YearLength; name: string; days: string }[] = [
  { value: 'shmuel', name: 'Shmuel', days: '365.25 days' },
  { value: 'ravAdda', name: 'Rav Adda', days: 'about 365.2468 days' },
  { value: 'measured', name: 'Measured', days: 'about 365.2422 days' },
]

export function YearLengthToggle({ length, onChange }: Props) {
  return (
    <fieldset className="year-length">
      <legend>Whose solar year?</legend>
      <div className="options">
        {OPTIONS.map(({ value, name, days }) => (
          <label key={value}>
            <input type="radio" name="year-length" value={value}
              checked={length === value} onChange={() => onChange(value)} />
            <span className="name"><i className={`key ${value}`} />{name}</span>
            <span className="days">{days}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

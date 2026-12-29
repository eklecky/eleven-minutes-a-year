import { useEffect, useRef, useState } from 'react'
import { scaleLinear } from 'd3-scale'
import { MAX_YEAR, MIN_YEAR, longDate, plural } from '../dates'
import { drift } from '../drift'
import { passover } from '../events'
import { passoverCycle, passoverPoint } from '../passoverCycle'
import type { YearLength } from '../tekufot'

interface Props {
  year: number
  length: YearLength
  onYearChange: (year: number) => void
}

const HEIGHT = 270
const M = { top: 34, right: 14, bottom: 30, left: 34 }
const y = scaleLinear([-5, 45], [HEIGHT - M.bottom, M.top])

const SPRING = { shmuel: 'Shmuel’s spring begins', ravAdda: 'Rav Adda’s spring begins' }

/** One sentence saying what happened between last Passover and this one. */
function explain(year: number): string {
  const now = passoverPoint(year)
  const today = Math.floor(Date.now() / 86_400_000) + 2440588 // as a Julian Day Number
  const is = now.date < today ? 'was' : 'is'

  const start = `Passover ${is} on ${longDate(now.date)}, ${plural(now.days, 'day')} after the real equinox.`
  if (year === MIN_YEAR) return start
  const change = now.days - passoverPoint(year - 1).days
  const moved = `That ${is} ${plural(Math.abs(change), 'day')} ${change < 0 ? 'earlier' : 'later'} in the season than the year before`
  return now.leap
    ? `${start} ${moved}, because a leap month was added before it.`
    : `${start} ${moved}, because 12 lunar months fall short of a solar year.`
}

export function PassoverStrip({ year, length, onYearChange }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  const points = passoverCycle(year)
  const last = points[points.length - 1].year
  const first = last - 18
  const x = scaleLinear([first - 0.5, last + 0.5], [M.left, Math.max(width - M.right, M.left + 1)])
  const labelEvery = width < 520 ? 4 : 2
  const spring = length === 'measured' ? null : drift(year)[length]
  const early = points.filter((p) => passover(p.year, length).daysAfterTekufah < 0).length

  const pick = (clientX: number, svg: SVGSVGElement) => {
    const at = Math.round(x.invert(clientX - svg.getBoundingClientRect().left))
    onYearChange(Math.min(Math.max(at, points[0].year), last, MAX_YEAR))
  }

  return (
    <figure className="strip">
      <h4>Why does Passover jump around?</h4>
      <p>
        In an ordinary year, Passover comes about 11 days earlier than the year before  because twelve lunar months are about 11 days shorter than a solar year. To keep it
        in spring, some years get a leap month (Adar Alef), which pushes it later again. The pattern repeats every 19 years, because that is when the sun and moon line up again:
        19 solar years are almost exactly 235 whole lunar months. Select a dot to see what happened that year.
      </p>
      <ul className="strip-key">
        <li><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" className="ordinary" /></svg>Ordinary year</li>
        <li><svg width="14" height="14" aria-hidden="true"><path d="M7 0L14 7L7 14L0 7Z" className="leap" /></svg>Leap month added</li>
      </ul>
      <div ref={box} className="strip-plot">
        <svg width={width} height={HEIGHT} role="img"
          aria-label={`Passovers from ${points[0].year} to ${last}: between ${Math.min(...points.map((p) => p.days))} and ${Math.max(...points.map((p) => p.days))} days after the real equinox.`}
          onClick={(e) => pick(e.clientX, e.currentTarget)}>
          <rect width={width} height={HEIGHT} fill="transparent" />
          <rect className="chosen-year" x={x(year - 0.5)} width={x(1) - x(0)} y={M.top - 8} height={HEIGHT - M.top + 8} rx={4} />
          <text className="axis" x={0} y={14}>Days after the real equinox</text>
          {[0, 10, 20, 30, 40].map((d) => (
            <g key={d}>
              <line className={d ? 'rule' : 'equinox-line'} x1={M.left} x2={width - M.right} y1={y(d)} y2={y(d)} />
              <text className="axis" x={M.left - 8} y={y(d)} dy="0.32em" textAnchor="end">{d}</text>
            </g>
          ))}
          <text className="axis" x={width - M.right} y={y(0) + 16} textAnchor="end">Real spring begins</text>
          {spring !== null && length !== 'measured' && (
            <line className={`spring ${length}`} x1={M.left} x2={width - M.right} y1={y(spring)} y2={y(spring)} />
          )}
          {points.slice(1).map((p, i) => (
            <line key={p.year} className={p.leap ? 'step leap' : 'step'}
              x1={x(points[i].year)} y1={y(points[i].days)} x2={x(p.year)} y2={y(p.days)} />
          ))}
          {points.map((p) => (
            <g key={p.year} transform={`translate(${x(p.year)},${y(p.days)})`}>
              <title>{`${longDate(p.date)}: ${plural(p.days, 'day')} after the real equinox`}</title>
              {p.leap ? <path className="leap" d="M0-8L8 0L0 8L-8 0Z" /> : <circle className="ordinary" r={6} />}
              {p.year === year && <text className="value" y={p.leap ? -13 : 22} textAnchor="middle">{p.days}</text>}
            </g>
          ))}
          {Array.from({ length: 19 }, (_, i) => first + i)
            .filter((n) => n === year || ((n - first) % labelEvery === 0 && Math.abs(n - year) >= labelEvery / 2 + 0.5))
            .map((n) => (
              <text key={n} className={n === year ? 'value' : 'axis'} x={x(n)} y={HEIGHT - 8} textAnchor="middle">{n}</text>
            ))}
        </svg>
      </div>
      {spring !== null && length !== 'measured' && (
        <p className="spring-note">
          <i className={`key ${length}`} />{SPRING[length]} at this line. By his count, {early === 0 ? 'none' : early} of
          these {points.length} Passovers {early === 1 ? 'comes' : 'come'} before spring.
        </p>
      )}
      <p className="explain" aria-live="polite">{explain(year)}</p>
      <div className="strip-nav">
        <button type="button" disabled={year - 19 < MIN_YEAR} onClick={() => onYearChange(year - 19)}>19 years earlier</button>
        <button type="button" disabled={year + 19 > MAX_YEAR} onClick={() => onYearChange(year + 19)}>19 years later</button>
      </div>
    </figure>
  )
}
import { useEffect, useMemo, useRef, useState } from 'react'
import { scaleLinear } from 'd3-scale'
import { select } from 'd3-selection'
import { zoom, zoomIdentity } from 'd3-zoom'
import type { ZoomBehavior, ZoomTransform } from 'd3-zoom'
import { MAX_YEAR, MIN_YEAR, isApproximate } from '../dates'
import { drift, driftSeries, nextBirkatYear } from '../drift'
import type { YearLength } from '../tekufot'

interface Props {
  year: number
  length: YearLength
  onYearChange: (year: number) => void
}

const HEIGHT = 380
const M = { top: 30, right: 16, bottom: 34, left: 44 }
const [Y_MIN, Y_MAX] = [-5, 35]
const START_ZOOM = 1.7
const SERIES = driftSeries()
const LINES = [
  { key: 'shmuel', name: 'Shmuel' },
  { key: 'ravAdda', name: 'Rav Adda' },
] as const

const y = scaleLinear([Y_MIN, Y_MAX], [HEIGHT - M.bottom, M.top])

const describe = (days: number) => {
  const n = Math.abs(days).toFixed(1)
  return n === '0.0' ? 'on the equinox' : `${n} days ${days > 0 ? 'after' : 'before'}`
}

export function Timeline({ year, length, onYearChange }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const zoomer = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null)
  const [width, setWidth] = useState(0)
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity)
  const [hover, setHover] = useState<number | null>(null)

  const base = useMemo(
    () => scaleLinear([MIN_YEAR, MAX_YEAR], [M.left, Math.max(width - M.right, M.left + 1)]),
    [width],
  )
  const x = transform.rescaleX(base)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  // d3-zoom handles dragging and pinching; React draws from the transform it reports.
  useEffect(() => {
    if (width === 0) return
    const extent: [[number, number], [number, number]] = [[M.left, 0], [width - M.right, HEIGHT]]
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 60])
      .extent(extent)
      .translateExtent(extent)
      // Plain scrolling still moves the page; Ctrl or Cmd plus scroll zooms.
      .filter((e) => !e.button && (e.type !== 'wheel' || e.ctrlKey || e.metaKey))
      .on('zoom', (e) => setTransform(e.transform))
    const node = select(svg.current!)
    node.call(behavior).on('dblclick.zoom', null)
    node.call(behavior.scaleTo, START_ZOOM)
    node.call(behavior.translateTo, base(new Date().getFullYear()), 0)
    zoomer.current = behavior
    return () => { node.on('.zoom', null) }
  }, [width, base])

  // Follow the year picker when its year is off screen.
  const [from, to] = x.domain()
  useEffect(() => {
    if (zoomer.current && (year < from || year > to)) {
      select(svg.current!).call(zoomer.current.translateTo, base(year), 0)
    }
    // Only when the year changes: dragging away from it should be allowed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year])

  const zoomBy = (factor: number) => {
    if (!zoomer.current) return
    const node = select(svg.current!)
    if (year >= from && year <= to) node.call(zoomer.current.translateTo, base(year), 0)
    node.call(zoomer.current.scaleBy, factor)
  }

  const yearAt = (clientX: number) => {
    const at = x.invert(clientX - svg.current!.getBoundingClientRect().left)
    return Math.round(Math.min(Math.max(at, MIN_YEAR, from), MAX_YEAR, to))
  }

  const path = (key: 'shmuel' | 'ravAdda') =>
    SERIES.map((p, i) => `${i ? 'L' : 'M'}${x(p.year).toFixed(1)},${y(p[key]).toFixed(1)}`).join('')
  const wedge = (key: 'shmuel' | 'ravAdda') =>
    `${path(key)}L${x(MAX_YEAR)},${y(0)}L${x(MIN_YEAR)},${y(0)}Z`

  const blessings: number[] = []
  if (x(28) - x(0) >= 16) {
    for (let b = nextBirkatYear(Math.max(MIN_YEAR, Math.ceil(from))); b <= Math.min(to, MAX_YEAR); b += 28) blessings.push(b)
  }

  const shown = hover ?? year
  const reading = drift(shown)
  const selected = drift(year)
  const inView = (n: number) => n >= from && n <= to
  const labelYear = from + (to - from) * 0.97
  const labelAt = drift(Math.round(Math.min(labelYear, MAX_YEAR)))

  return (
    <figure className="timeline">
      <div className="readout">
        <strong>{shown}</strong>
        {LINES.map(({ key, name }) => (
          <span key={key}><i className={`key ${key}`} />{name} <b>{describe(reading[key])}</b></span>
        ))}
        {isApproximate(shown) && <span>approximate</span>}
        <div className="zoom">
          <button type="button" aria-label="Zoom out" disabled={transform.k <= 1} onClick={() => zoomBy(1 / 1.8)}>−</button>
          <button type="button" aria-label="Zoom in" disabled={transform.k >= 60} onClick={() => zoomBy(1.8)}>+</button>
        </div>
      </div>
      <div ref={box} className="plot">
        <svg ref={svg} width={width} height={HEIGHT} role="img"
          aria-label={`Days between the measured spring equinox and each traditional spring tekufah. In ${year}, Shmuel’s is ${describe(selected.shmuel)} and Rav Adda’s is ${describe(selected.ravAdda)}.`}
          onPointerMove={(e) => setHover(yearAt(e.clientX))}
          onPointerLeave={() => setHover(null)}
          onClick={(e) => onYearChange(yearAt(e.clientX))}>
          <defs>
            <clipPath id="plot-area">
              <rect x={M.left} y={0} width={Math.max(width - M.left - M.right, 0)} height={HEIGHT - M.bottom} />
            </clipPath>
          </defs>
          <rect width={width} height={HEIGHT} fill="transparent" />
          {[10, 20, 30].map((d) => (
            <g key={d}>
              <line className="grid" x1={M.left} x2={width - M.right} y1={y(d)} y2={y(d)} />
              <text className="tick" x={M.left - 8} y={y(d)} dy="0.32em" textAnchor="end">{d}</text>
            </g>
          ))}
          <text className="tick" x={M.left - 8} y={y(0)} dy="0.32em" textAnchor="end">0</text>
          <text className="tick" x={M.left} y={14}>Days after the real equinox</text>
          <g clipPath="url(#plot-area)">
            {length !== 'measured' && <path className={`wedge ${length}`} d={wedge(length)} />}
            <line className="equinox" x1={M.left} x2={width - M.right} y1={y(0)} y2={y(0)} />
            {LINES.map(({ key }) => (
              <path key={key} className={`line ${key} ${length === key ? 'chosen' : ''}`} d={path(key)} />
            ))}
            {blessings.map((b) => <circle key={b} className="blessing" cx={x(b)} cy={y(drift(b).shmuel)} r={4.5} />)}
            {hover !== null && <line className="hover" x1={x(hover)} x2={x(hover)} y1={M.top} y2={HEIGHT} />}
            {inView(year) && (
              <>
                <line className="selected" x1={x(year)} x2={x(year)} y1={M.top} y2={HEIGHT} />
                {LINES.map(({ key }) => <circle key={key} className={`dot ${key}`} cx={x(year)} cy={y(selected[key])} r={6} />)}
              </>
            )}
          </g>
          {LINES.map(({ key, name }) => (
            <text key={key} className="line-label" textAnchor="end"
              x={x(labelYear)} y={y(labelAt[key]) - 14}>{name}</text>
          ))}
          <text className="line-label" x={M.left + 8} y={y(0) + 20}>Real equinox</text>
          {x.ticks(Math.max(3, Math.floor(width / 110))).filter(Number.isInteger).map((t) => (
            <text key={t} className="tick" x={x(t)} y={HEIGHT - 12} textAnchor="middle">{t}</text>
          ))}
        </svg>
      </div>
      <figcaption>
        Drag to move through time, and select any point to choose its year.
        {blessings.length > 0 ? ' Rings on Shmuel’s line mark Birkat HaChamah.' : ' Zoom in to see each Birkat HaChamah.'}
        {' '}Before 1700 and after 2200, the measured equinox is approximate.
      </figcaption>
      <details className="table">
        <summary>Show as a table</summary>
        <table>
          <thead><tr><th scope="col">Year</th><th scope="col">Shmuel</th><th scope="col">Rav Adda</th></tr></thead>
          <tbody>
            {[100, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000].map(drift).map((d) => (
              <tr key={d.year}><th scope="row">{d.year}</th><td>{describe(d.shmuel)}</td><td>{describe(d.ravAdda)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

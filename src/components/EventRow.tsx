import type { ReactNode } from 'react'
import type { Source } from '../sources'

interface Props {
  id: string // used by links to this section
  name: string
  about: string
  headline: string
  facts: string[]
  sources: Source[]
  chart?: ReactNode
  children: ReactNode // the "Why this date?" explanation
}

export function EventRow({ id, name, about, headline, facts, sources, chart, children }: Props) {
  return (
    <article id={id} className="event">
      <header>
        <h3>{name}</h3>
        <p>{about}</p>
      </header>
      <div className="answer">
        <p className="headline">{headline}</p>
        {facts.map((fact) => <p key={fact}>{fact}</p>)}
        {chart}
        <details>
          <summary>Why this date?</summary>
          <div className="why">
            {children}
            <h4>Sources</h4>
            {sources.map((s) => (
              <blockquote key={s.ref}>
                {s.hebrew && <p lang="he" dir="rtl">{s.hebrew}</p>}
                <p>{s.english}</p>
                {s.note && <p className="source-note"><strong>Note:</strong> {s.note}</p>}
                <cite><a href={s.url} target="_blank" rel="noreferrer">{s.ref}</a></cite>
              </blockquote>
            ))}
          </div>
        </details>
      </div>
    </article>
  )
}
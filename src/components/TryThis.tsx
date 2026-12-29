import { flushSync } from 'react-dom'
import { toSearch } from '../urlState'
import type { Choice } from '../urlState'

interface Props {
  onChoose: (choice: Choice) => void
}

// "section" is the id of the event to show, set in Events.tsx.
const EXAMPLES: { text: string; choice: Choice; section: string }[] = [
  { text: 'The next blessing on the sun, 2037', choice: { year: 2037, length: 'shmuel' }, section: 'birkat-hachamah' },
  { text: 'A late Passover, 2027', choice: { year: 2027, length: 'measured' }, section: 'passover' },
  { text: 'Asking for rain in the year 4000', choice: { year: 4000, length: 'shmuel' }, section: 'tal-umatar' },
]

export function TryThis({ onChoose }: Props) {
  return (
    <nav className="try-this" aria-label="Examples">
      <span>Try:</span>
      {EXAMPLES.map(({ text, choice, section }) => (
        <a key={section} href={`${toSearch(choice)}#${section}`}
          onClick={(e) => {
            // Let the browser handle opening in a new tab or window.
            if (e.metaKey || e.ctrlKey || e.shiftKey) return
            e.preventDefault()
            flushSync(() => onChoose(choice)) // update the page first, so the scroll lands in the right place
            document.getElementById(section)?.scrollIntoView()
          }}>{text}</a>
      ))}
    </nav>
  )
}

import type { Quote } from '../content/quotes'

/** Approved quotes from people who worked with me. The grid takes one or more. */
export function Quotes({ quotes, label = 'What the Tixters team says' }: { quotes: Quote[]; label?: string }) {
  return (
    <section className="quotes" aria-label={label}>
      {quotes.map((q) => (
        <figure className="quote" key={q.who} data-rv>
          <blockquote>
            <p>{q.text}</p>
          </blockquote>
          <figcaption>— {q.who}</figcaption>
        </figure>
      ))}
    </section>
  )
}

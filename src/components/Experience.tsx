import { experience } from '../content'
import { Section } from './Section'

/** Every role as a plain row: org and dates on the left, title and summary on the right. */
export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve worked.">
      <ul className="border-t border-line">
        {experience.map((r) => (
          <li
            key={r.org}
            className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[16rem_1fr]"
          >
            <div className="text-sm text-muted">
              <p className="font-medium text-text">{r.org}</p>
              <p className="mt-0.5">{r.period}</p>
            </div>
            <div>
              <h3 className="font-semibold leading-snug">
                {r.href ? (
                  <a href={r.href} className="underline-offset-4 hover:text-accent-ink hover:underline">
                    {r.title} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  r.title
                )}
              </h3>
              <p className="mt-1 leading-relaxed text-muted">{r.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

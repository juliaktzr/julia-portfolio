import { experience } from '../content'
import { Section } from './Section'

/** Every role as a plain row: org and dates on the left, title and summary on the right. */
export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="border-t border-line">
        {experience.map((r) => (
          <li key={r.org} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-medium">{r.org}</p>
              <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.1em] text-muted">{r.period}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display text-[1.375rem] font-semibold leading-snug">
                {r.href ? (
                  <a href={r.href} className="underline-offset-4 hover:text-accent-ink hover:underline">
                    {r.title} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  r.title
                )}
              </h3>
              <p className="mt-1 max-w-[65ch] text-muted">{r.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

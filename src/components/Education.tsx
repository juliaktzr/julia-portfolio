import { Fragment } from 'react'
import { education } from '../content'
import { Section } from './Section'

/** The two degrees as a left-to-right path, coursework grouped under it, study abroad as a note. */
export function Education() {
  return (
    <Section id={education.id} eyebrow={education.eyebrow} title={education.title} intro={education.intro}>
      <ol className="flex flex-col items-stretch gap-4 md:flex-row md:items-start md:gap-6">
        {education.degrees.map((d, i) => (
          <Fragment key={d.degree}>
            {i > 0 && (
              <li aria-hidden="true" className="flex justify-center text-2xl text-muted md:mt-6">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </li>
            )}
            <li className="flex-1">
              <h3 className="font-display text-xl font-semibold leading-snug">{d.degree}</h3>
              <p className="mt-1 text-sm text-muted">
                {d.school} · {d.period} · {d.location}
              </p>
              {'detail' in d && <p className="mt-2 text-sm leading-relaxed text-muted">{d.detail}</p>}
              {'highlight' in d && <p className="mt-2 font-semibold text-accent-ink">{d.highlight}</p>}
            </li>
          </Fragment>
        ))}
      </ol>

      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {education.coursework.map((c) => (
          <div key={c.group}>
            <dt className="text-sm font-semibold">{c.group}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{c.courses.join(', ')}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-sm text-muted">{education.abroad}</p>
    </Section>
  )
}

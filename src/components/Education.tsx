import { Fragment } from 'react'
import { education } from '../content'
import { Section } from './Section'

/** The two degrees as a left-to-right path, coursework grouped under it, study abroad as a note. */
export function Education() {
  return (
    <Section id={education.id} title={education.title} intro={education.intro} tone="blush">
      <ol className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-8">
        {education.degrees.map((d, i) => (
          <Fragment key={d.degree}>
            {i > 0 && (
              <li aria-hidden="true" className="flex items-center justify-center text-muted md:mt-10">
                <span className="h-8 w-px bg-text/30 md:h-px md:w-16" />
                <span className="-ml-1 hidden text-lg leading-none md:inline">›</span>
              </li>
            )}
            <li>
              <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-muted">
                {d.school} · {d.period} · {d.location}
              </p>
              <h3 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight">{d.degree}</h3>
              {'detail' in d && <p className="mt-2 text-muted">{d.detail}</p>}
              {'highlight' in d && (
                <p className="mt-3 font-display text-xl font-semibold text-accent-ink">{d.highlight}</p>
              )}
            </li>
          </Fragment>
        ))}
      </ol>

      <dl className="mt-12 grid gap-6 border-t border-text/15 pt-8 sm:grid-cols-3">
        {education.coursework.map((c) => (
          <div key={c.group}>
            <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">{c.group}</dt>
            {c.courses.map((course, i) => (
              <dd key={course} className={`text-muted ${i === 0 ? 'mt-2' : 'mt-1'}`}>
                {course}
              </dd>
            ))}
          </div>
        ))}
      </dl>

      {/* Study abroad styled like the degrees above, with its coursework in the right column. */}
      <div className="mt-10 grid gap-6 border-t border-text/15 pt-8 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-muted">
            {education.abroad.label} · {education.abroad.period} ·{' '}
            <span className="whitespace-nowrap">{education.abroad.location}</span>
          </p>
          <h3 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight">{education.abroad.school}</h3>
        </div>
        <div>
          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">
            {education.abroad.coursesLabel}
          </p>
          <ul className="mt-2 text-muted">
            {education.abroad.courses.map((course) => (
              <li key={course} className="mt-1 first:mt-0">
                {course}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

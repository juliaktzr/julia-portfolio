import { education } from '../content'
import { Section } from './Section'

export function Education() {
  return (
    <Section id={education.id} eyebrow={education.eyebrow} title={education.title}>
      <div className="grid gap-6 md:grid-cols-2 print:grid-cols-2 print:gap-3">
        {education.schools.map((s) => (
          <article
            key={`${s.name}-${s.programs[0].period}`}
            className="flex gap-5 rounded-xl border border-line bg-surface/60 p-5 print:p-3 sm:p-6"
          >
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#faf6f1] ring-1 ring-line ${
                s.logoStyle === 'seal' ? 'p-2' : 'p-3'
              }`}
            >
              <img
                src={s.logo}
                alt={s.logoAlt}
                loading="lazy"
                width={64}
                height={64}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug">{s.name}</h3>
              {s.programs.map((p, i) => (
                <div key={p.degree} className={i > 0 ? 'mt-4 border-t border-line pt-4 print:mt-2 print:pt-2' : ''}>
                  <p className="mt-1 text-sm text-text">{p.degree}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.detail}</p>
                  {'coursework' in p && <p className="mt-1 text-sm leading-relaxed text-muted">{p.coursework}</p>}
                  <p className="mt-3 font-mono text-xs text-muted">
                    {p.period} · {p.location}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

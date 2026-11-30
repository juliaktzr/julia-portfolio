import { featuredWork, sideProjects, work, type FeaturedWork, type SideProject } from '../content'
import { Section } from './Section'

/** Two featured projects that link to their case studies, then the smaller projects. */
export function Work() {
  return (
    <Section id={work.id} eyebrow={work.eyebrow} title={work.title}>
      <div className="grid gap-6 md:grid-cols-2">
        {featuredWork.map((w) => (
          <FeaturedCard key={w.name} work={w} />
        ))}
      </div>

      <h3 className="mt-14 font-display text-xl font-semibold">{sideProjects.title}</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {sideProjects.items.map((p) => (
          <SmallCard key={p.name} project={p} />
        ))}
      </div>
    </Section>
  )
}

/**
 * The title link stretches over the whole card, so anywhere on it opens the case study.
 * The outside link sits above that layer so it stays separately clickable.
 */
function FeaturedCard({ work: w }: { work: FeaturedWork }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface/60">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={w.image.src}
          alt={w.image.alt}
          width={w.image.width}
          height={w.image.height}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-muted">{w.meta}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">
          <a href={w.href} className="after:absolute after:inset-0 after:content-['']">
            {w.title}
          </a>
        </h3>
        <p className="mt-3 text-text/80">{w.proof}</p>
        <p className="mt-3 text-sm text-muted">{w.tools.join(' · ')}</p>
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-medium">
          <span className="text-accent-ink">
            Read case study <span aria-hidden="true">→</span>
          </span>
          {w.external && (
            <a
              href={w.external.href}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 text-accent-ink underline-offset-4 hover:underline"
            >
              {w.external.label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {w.name} (opens in a new tab)</span>
            </a>
          )}
        </p>
      </div>
    </article>
  )
}

function SmallCard({ project: p }: { project: SideProject }) {
  return (
    <article className="flex gap-5 rounded-xl border border-line bg-surface/60 p-5">
      <div className="flex w-28 shrink-0 items-center justify-center rounded-lg bg-accent/15 p-3 sm:w-32">
        <img
          src={p.image.src}
          alt={p.image.alt}
          width={p.image.width}
          height={p.image.height}
          loading="lazy"
          className="max-h-44 w-auto rounded-md shadow-sm"
        />
      </div>
      <div className="flex min-w-0 flex-col">
        <h4 className="font-display text-lg font-semibold">{p.name}</h4>
        <p className="mt-1 text-text/80">{p.line}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.decision}</p>
        <a
          href={p.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-auto pt-3 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
        >
          {p.link.label} <span aria-hidden="true">↗</span>
          <span className="sr-only"> {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

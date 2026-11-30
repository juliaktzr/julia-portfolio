import { featuredWork, sideProjects, work, type FeaturedWork, type SideProject } from '../content'
import { Section } from './Section'

/** Two featured projects that link to their case studies, then the smaller projects. */
export function Work() {
  return (
    <Section
      id={work.id}
      title={work.title}
      tone="navy"
      className="md:pt-10! lg:pt-7!"
      staticTitle
      titleLink={{ href: '#work-cards', label: 'Scroll to selected work' }}
    >
      <div id="work-cards" className="grid scroll-mt-20 gap-6 md:grid-cols-2 md:gap-8">
        {featuredWork.map((w) => (
          <FeaturedCard key={w.name} work={w} />
        ))}
      </div>

      <h3 className="mt-14 font-display text-2xl font-semibold">{sideProjects.title}</h3>
      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-8">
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
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-surface transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(0_0_0/0.3)] motion-reduce:transform-none motion-reduce:transition-none">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={w.image.src}
          alt={w.image.alt}
          width={w.image.width}
          height={w.image.height}
          loading="lazy"
          style={w.image.position ? { objectPosition: w.image.position } : undefined}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-muted">{w.meta}</p>
        <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight">
          <a href={w.href} className="after:absolute after:inset-0 after:content-['']">
            {w.title}
          </a>
        </h3>
        <p className="mt-3">{w.proof}</p>
        <p className="mt-2 text-sm text-muted">{w.tools.join(' · ')}</p>
        <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 font-medium text-accent-ink">
          <span>
            Read case study <span aria-hidden="true">→</span>
          </span>
          {w.external && (
            <a
              href={w.external.href}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 underline-offset-4 hover:underline"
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
    <article className="flex flex-col gap-5 lg:flex-row lg:gap-6">
      <div className="flex shrink-0 items-center justify-center rounded-xl bg-blush p-4 lg:w-[252px]">
        <img
          src={p.image.src}
          alt={p.image.alt}
          width={p.image.width}
          height={p.image.height}
          loading="lazy"
          className="h-auto w-[220px] rounded-xl shadow-[0_8px_20px_rgb(27_34_54/0.25)]"
        />
      </div>
      <div className="flex min-w-0 flex-col py-1">
        <h4 className="font-display text-[1.375rem] font-semibold leading-tight">{p.name}</h4>
        <p className="mt-2">{p.line}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.decision}</p>
        <a
          href={p.link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-auto pt-4 font-medium text-accent-ink underline-offset-4 hover:underline"
        >
          {p.link.label} <span aria-hidden="true">↗</span>
          <span className="sr-only"> {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

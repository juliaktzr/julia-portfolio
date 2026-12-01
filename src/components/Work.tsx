import { featuredWork, sideProjects, work, type FeaturedWork, type SideProject } from '../content'
import { Section } from './Section'

/** Two featured projects that link to their case studies, then the smaller projects. */
export function Work() {
  return (
    <Section id={work.id} title={work.title} tone="navy" className="md:pt-10! lg:pt-7!" staticTitle>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {featuredWork.map((w) => (
          <FeaturedCard key={w.name} work={w} />
        ))}
      </div>

      <h3 className="mt-14 font-display text-2xl font-semibold">{sideProjects.title}</h3>
      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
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
      <div className="print-hidden aspect-[16/10] overflow-hidden">
        <img
          src={w.image.src}
          alt={w.image.alt}
          width={w.image.width}
          height={w.image.height}
          loading="lazy"
          style={w.image.position ? { objectPosition: w.image.position } : undefined}
          className="h-full w-full object-cover object-top"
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
        <p className="print-hidden mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 font-medium text-accent-ink">
          <span>
            Read case study <span aria-hidden="true">→</span>
          </span>
          {w.external && (
            <a
              href={w.external.href}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 underline-offset-4 before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] hover:underline"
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

/** Phones: the screenshot sits beside the text. From sm up it sits on top, in a fixed-height box so the text lines up across columns. */
function SmallCard({ project: p }: { project: SideProject }) {
  const shadow = 'shadow-[0_8px_20px_rgb(27_34_54/0.25)]'
  return (
    <article className="flex flex-row items-start gap-4 sm:flex-col sm:items-stretch sm:gap-5">
      <div className="print-hidden flex shrink-0 items-center justify-center rounded-xl bg-blush p-2 sm:h-[340px] sm:p-4">
        {p.images.length === 1 ? (
          <img
            src={p.images[0].src}
            alt={p.images[0].alt}
            width={p.images[0].width}
            height={p.images[0].height}
            loading="lazy"
            className={`h-auto w-[120px] rounded-lg sm:h-[300px] sm:w-auto sm:rounded-xl ${shadow}`}
          />
        ) : (
          // The first image in front, lower left; the second behind it, offset up and right.
          <div className="relative w-[120px] sm:w-full sm:max-w-[300px]">
            {[...p.images].reverse().map((im, i) => (
              <img
                key={im.src}
                src={im.src}
                alt={im.alt}
                width={im.width}
                height={im.height}
                loading="lazy"
                className={`h-auto w-[84%] rounded-md sm:rounded-lg ${shadow} ${
                  i === 0 ? 'absolute right-0 top-0' : 'relative mt-[16%]'
                }`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-1">
        {p.label && (
          <p className="mb-2 text-[0.8125rem] uppercase tracking-[0.12em] text-muted">{p.label}</p>
        )}
        <h4 className="font-display text-[1.375rem] font-semibold leading-tight">{p.name}</h4>
        <p className="mt-2">{p.line}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.decision}</p>
        <p className="print-hidden flex flex-wrap gap-x-6 gap-y-2 pt-4">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="relative font-medium text-accent-ink underline-offset-4 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] hover:underline"
            >
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only">
                {' '}
                {p.links.length === 1 ? p.name : ''} (opens in a new tab)
              </span>
            </a>
          ))}
        </p>
      </div>
    </article>
  )
}

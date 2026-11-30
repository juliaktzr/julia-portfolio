import { useEffect, type ReactNode } from 'react'
import { pegaPage, witnessPage, type CaseStudyDecision, type CaseStudyImage } from '../content'
import { FlowDiagram } from './FlowDiagram'
import { PipelineDiagram } from './PipelineDiagram'
import { Reveal } from './Reveal'

export function PegaPage() {
  const p = pegaPage
  useDocTitle(p.docTitle)
  return (
    <Page>
      <Header name={p.name} title={p.title} intro={p.intro}>
        <Fact label="Role">{p.role}</Fact>
        <Fact label="Dates">{p.period}</Fact>
        <Fact label="Team">{p.team}</Fact>
        <Fact label="Stack">{p.stack.join(' · ')}</Fact>
      </Header>
      <p className="mt-5 text-lg font-medium text-accent-ink">{p.proof}</p>

      <Block title="The problem">
        <p>{p.problem}</p>
      </Block>
      <Block title="What I built">
        <p>{p.built}</p>
      </Block>
      <Reveal className="mt-12">
        <FlowDiagram />
      </Reveal>
      <Block title="How I decided">
        {p.decided.map((para) => (
          <p key={para}>{para}</p>
        ))}
        {/* TODO(Julia): add detail on each option, and why the fourth is a native Pega build */}
      </Block>
      <Reveal className="mt-12 grid items-start gap-8 md:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Results</h2>
          <div className="mt-3 max-w-[65ch] text-lg leading-relaxed">
            <p>{p.results}</p>
          </div>
        </div>
        <Figure image={p.presentation} />
      </Reveal>

      <Reveal className="mt-14 grid items-start gap-6 md:grid-cols-[2fr_3fr]">
        <Figure image={p.teamPhoto} />
        <div>
          <h2 className="font-display text-xl font-semibold">{p.boston.title}</h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {p.boston.photos.map((ph) => (
              <Figure key={ph.src} image={ph} />
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal className="mt-8">
        <figure>
          <img
            src={p.banner.src}
            alt={p.banner.alt}
            width={p.banner.width}
            height={p.banner.height}
            loading="lazy"
            className="aspect-[4/1] w-full rounded-xl object-cover object-[50%_40%]"
          />
          <figcaption className="mt-2 text-sm text-muted">{p.banner.caption}</figcaption>
        </figure>
      </Reveal>

      <NextLinks other={{ label: witnessPage.name, href: witnessPage.path }} />
    </Page>
  )
}

export function WitnessPage() {
  const p = witnessPage
  useDocTitle(p.docTitle)
  return (
    <Page>
      <Header name={p.name} title={p.title} intro={p.intro}>
        <Fact label="Role">{p.role}</Fact>
        <Fact label="Team">{p.team}</Fact>
        <Fact label="Stack">{p.stack.join(' · ')}</Fact>
      </Header>
      <p className="mt-6 flex flex-wrap gap-3">
        {p.links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex h-11 items-center rounded-full px-5 text-sm font-medium transition-colors ${
              i === 0
                ? 'bg-text text-bg hover:bg-accent-ink'
                : 'border border-text/30 hover:border-accent hover:text-accent-ink'
            }`}
          >
            {l.label} <span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </p>

      <Block title="The problem">
        <p>{p.problem}</p>
      </Block>
      <Block title="What I built">
        <p>{p.built}</p>
      </Block>
      <Block title="How I decided">
        {p.decisions.map((d) => (
          <Decision key={d.chose} d={d} />
        ))}
      </Block>

      <Reveal className="mt-12">
        <PipelineDiagram title={p.pipeline.title} steps={p.pipeline.steps} />
      </Reveal>

      <Reveal className="mt-12">
        <Figure image={p.briefing} />
      </Reveal>

      <NextLinks other={{ label: pegaPage.name, href: pegaPage.path }} />
    </Page>
  )
}

function useDocTitle(title: string) {
  useEffect(() => {
    const before = document.title
    document.title = title
    return () => {
      document.title = before
    }
  }, [title])
}

function Page({ children }: { children: ReactNode }) {
  return <article className="mx-auto max-w-content px-4 pb-20 pt-24 sm:px-6 sm:pt-28">{children}</article>
}

function Header({
  name,
  title,
  intro,
  children,
}: {
  name: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <header>
      <p className="text-sm uppercase tracking-[0.12em] text-muted">{name}</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-text/80">{intro}</p>
      <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-line py-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {children}
      </dl>
    </header>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="mt-12">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-3 max-w-[65ch] space-y-4 text-lg leading-relaxed">{children}</div>
    </Reveal>
  )
}

/** A tradeoff written as prose: the choice in bold, then what it beat and why. */
function Decision({ d }: { d: CaseStudyDecision }) {
  return (
    <p>
      <strong className="font-semibold">{d.chose}.</strong> I chose this over{' '}
      {d.over.charAt(0).toLowerCase() + d.over.slice(1)}. {d.why}
    </p>
  )
}

function Figure({ image }: { image: CaseStudyImage }) {
  return (
    <figure>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="h-auto w-full rounded-xl"
      />
      {image.caption && <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption>}
    </figure>
  )
}

function NextLinks({ other }: { other: { label: string; href: string } }) {
  return (
    <nav
      aria-label="More work"
      className="mt-20 flex flex-wrap justify-between gap-4 border-t border-line pt-6"
    >
      <a href="/" className="font-medium text-accent-ink underline-offset-4 hover:underline">
        <span aria-hidden="true">← </span>Back home
      </a>
      <a href={other.href} className="font-medium text-accent-ink underline-offset-4 hover:underline">
        Next: {other.label} <span aria-hidden="true">→</span>
      </a>
    </nav>
  )
}

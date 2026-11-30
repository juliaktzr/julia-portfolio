import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export type Tone = 'ivory' | 'blush' | 'navy' | 'burgundy'

type Props = {
  id: string
  title: string
  intro?: string
  tone?: Tone
  children: ReactNode
  className?: string
  /** Optional full-bleed layer behind the content, such as a photo. */
  backdrop?: ReactNode
}

/** Shared section frame: a full-width band in its tone, a heading, and an optional intro line. */
export function Section({ id, title, intro, tone = 'ivory', children, className = '', backdrop }: Props) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-14 py-10 md:py-[70px] ${backdrop ? 'overflow-hidden' : ''} ${tone === 'ivory' ? '' : `tone-${tone}`} ${className}`}
      aria-labelledby={`${id}-title`}
    >
      {backdrop}
      <div className="relative mx-auto max-w-content px-4 sm:px-6">
        <Reveal>
          <h2
            id={`${id}-title`}
            className="font-display text-[2.25rem] font-semibold leading-tight md:text-5xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        <Reveal delay={0.1} className="mt-8 md:mt-10">
          {children}
        </Reveal>
      </div>
    </section>
  )
}

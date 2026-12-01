import { m, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { contact, hero, site } from '../content'
import { buttonStyles } from './buttonStyles'

const RING = 300
const RING_R = 124
const RING_C = 2 * Math.PI * RING_R
// The ring path starts on the left and runs clockwise around the circle twice, so any
// word can be centered anywhere on the circle without running off either end of the path.
const half = `a${RING_R},${RING_R} 0 1,1 ${RING_R * 2},0 a${RING_R},${RING_R} 0 1,1 -${RING_R * 2},0`
const ringPath = `M${RING / 2},${RING / 2} m-${RING_R},0 ${half} ${half}`

/**
 * Where to center something on the ring, as a distance along the path. `turn` is the share
 * of a full circle clockwise from the top (0 is the top). It lands on the second lap.
 */
const ringOffset = (turn: number) => RING_C * (0.5 + ((0.75 + turn) % 1))

const btn = 'inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors'

const socials: { label: string; href: string; icon: ReactNode; download?: string; ariaLabel?: string }[] = [
  { label: 'LinkedIn', href: site.linkedin, icon: <LinkedInIcon /> },
  { label: 'GitHub', href: site.github, icon: <GitHubIcon /> },
  { label: 'Email', href: `mailto:${site.email}`, icon: <MailIcon /> },
  {
    label: 'Resume',
    href: site.resumeUrl,
    icon: <DownloadIcon />,
    download: site.resumeFilename,
    ariaLabel: 'Download resume (PDF)',
  },
]

const ease = [0.22, 1, 0.36, 1] as const
/** When the text starts fading up, as the ring around the portrait finishes drawing. */
const TEXT_START = 0.5
const TEXT_STEP = 0.1

/** Fade-up entrance for the i-th line of hero text. Reduced motion shows everything at once. */
function useEnter() {
  const reduce = useReducedMotion() ?? false
  return (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: TEXT_START + i * TEXT_STEP, ease },
        }
}

export function Hero() {
  const enter = useEnter()
  return (
    // On desktop the hero leaves 120px of the first screen for the Selected work heading.
    <section
      id="top"
      className="relative mx-auto flex max-w-content flex-col items-center px-4 pb-10 pt-8 text-center sm:px-6 md:pt-10 lg:min-h-[calc(100svh-120px)] lg:justify-center lg:pb-[52px] lg:pt-4 print:min-h-0 print:py-6"
    >
      <Portrait />

      <m.p {...enter(0)} className="print-hidden mt-3 font-display text-2xl italic text-muted">
        {hero.greeting}
      </m.p>
      <m.h1
        {...enter(1)}
        className="mt-1 font-display text-[clamp(3.25rem,9.5vw,6.875rem)] font-semibold leading-[0.95] tracking-[-0.02em]"
      >
        {site.name}
      </m.h1>
      <m.p {...enter(2)} className="mt-3 text-[1.0625rem] leading-relaxed text-muted">
        {hero.credential.map((part, i) => (
          <span key={part}>
            {i > 0 && (
              <span aria-hidden="true" className="mx-2 hidden sm:inline">
                ·
              </span>
            )}
            {i > 0 && <span className="sr-only">, </span>}
            <span className="block sm:inline">{part}</span>
          </span>
        ))}
      </m.p>
      {/* Printed instead of the buttons and icons below. */}
      <p className="print-only mt-1 text-muted">
        {[...contact.links.map((l) => l.value), site.domain].join('  ·  ')}
      </p>
      <m.div {...enter(3)} className="print-hidden mt-3 max-w-[44rem]">
        <p className="text-lg leading-relaxed">{hero.intro}</p>
        <p className="mt-1 text-balance text-[0.9375rem] leading-relaxed text-muted">{hero.looking}</p>
      </m.div>

      <m.div {...enter(4)} className="print-hidden mt-6 flex flex-wrap items-center justify-center gap-3">
        {hero.buttons.map((b) => (
          <a key={b.label} href={b.href} className={`${btn} ${buttonStyles[b.kind]}`}>
            {b.label}
          </a>
        ))}
        <span aria-hidden="true" className="mx-1.5 hidden h-7 w-px bg-line sm:block" />
        <ul className="flex gap-3">
          {socials.map((s) => {
            const external = s.href.startsWith('http')
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.ariaLabel ?? (external ? `${s.label} (opens in a new tab)` : s.label)}
                  title={s.label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  download={s.download}
                  className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${buttonStyles.secondary}`}
                >
                  {s.icon}
                </a>
              </li>
            )
          })}
        </ul>
      </m.div>

      <ScrollCue />
    </section>
  )
}

/**
 * Desktop-only chevron near the bottom of the hero that scrolls to Selected work. It enters
 * with the rest of the hero, fades out once the page scrolls past 40px, and stays gone.
 * With reduced motion it shows and hides without fading, and the global smooth scroll jumps.
 */
function ScrollCue() {
  const enter = useEnter()
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) {
        setGone(true)
        window.removeEventListener('scroll', onScroll)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <m.div {...enter(4)} className="print-hidden absolute inset-x-0 bottom-4 hidden justify-center lg:flex">
      <a
        href="#work"
        aria-label="Scroll to selected work"
        aria-hidden={gone || undefined}
        tabIndex={gone ? -1 : undefined}
        className={`flex items-center justify-center rounded-full p-2 text-muted transition-opacity duration-500 hover:text-text motion-reduce:transition-none ${
          gone ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <svg width="20" height="11" viewBox="0 0 20 11" fill="none" aria-hidden="true">
          <path
            d="M1 1l9 9 9-9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </m.div>
  )
}

/**
 * Headshot inside a slowly turning ring of words. Hovering pauses it. The photo fills 220 of
 * the 300-unit box, so the words sit just outside it (about 270 across) with a small gap.
 * Under 1024px the box is 218px, so the photo is about 160px. On desktop screens shorter than
 * about 800px it shrinks a little so the Selected work heading still fits on the first screen.
 * On load a line draws around the photo, then the dotted ring and the words fade in.
 */
/** Even starting layout: word centers a quarter-turn apart, stars halfway between. */
const evenLayout = () => ({
  words: hero.ring.map((_, i) => i / hero.ring.length),
  stars: hero.ring.map((_, i) => (i + 0.5) / hero.ring.length),
})

/**
 * Measures each ring word once the fonts load, then spreads the leftover space evenly so
 * every gap between words is the same size, with a star centered in each gap.
 */
function useRingLayout() {
  const refs = useRef<(SVGTextPathElement | null)[]>([])
  const [layout, setLayout] = useState(evenLayout)

  useEffect(() => {
    let cancelled = false
    const measure = () => {
      const lengths = refs.current.map((el) => el?.getComputedTextLength() ?? 0)
      if (cancelled || lengths.some((l) => !l)) return
      const gap = (RING_C - lengths.reduce((a, b) => a + b, 0)) / lengths.length
      const words: number[] = []
      const stars: number[] = []
      let start = 0
      lengths.forEach((len) => {
        words.push(start + len / 2)
        stars.push(start + len + gap / 2)
        start += len + gap
      })
      // Put the first word's center at the top.
      const toTurn = (at: number) => ((((at - words[0]) / RING_C) % 1) + 1) % 1
      setLayout({ words: words.map(toTurn), stars: stars.map(toTurn) })
    }
    document.fonts.ready.then(measure)
    return () => {
      cancelled = true
    }
  }, [])

  return { refs, layout }
}

function Portrait() {
  const reduce = useReducedMotion() ?? false
  const intro = (props: object) => (reduce ? {} : props)
  const { refs, layout } = useRingLayout()
  return (
    <div className="hero-portrait group relative flex aspect-square w-full max-w-[218px] shrink-0 lg:max-w-[clamp(180px,calc(100svh-526px),300px)] items-center justify-center overflow-hidden rounded-full print:hidden">
      {!reduce && (
        <svg className="absolute inset-0 -rotate-90" viewBox={`0 0 ${RING} ${RING}`} aria-hidden="true">
          <m.circle
            cx={RING / 2}
            cy={RING / 2}
            r={146}
            fill="none"
            className="stroke-accent-ink"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.8 }}
            animate={{ pathLength: 1, opacity: 0 }}
            transition={{ pathLength: { duration: 0.9, ease }, opacity: { duration: 0.5, delay: 0.8 } }}
          />
        </svg>
      )}
      {/* Wrappers carry the entrance so it doesn't fight the CSS spin on the svgs. */}
      <m.div
        className="absolute inset-0"
        {...intro({
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.5, delay: 0.6 },
        })}
      >
        <svg className="hero-dots absolute inset-0" viewBox={`0 0 ${RING} ${RING}`} aria-hidden="true">
          <circle
            cx={RING / 2}
            cy={RING / 2}
            r={146}
            fill="none"
            className="stroke-accent-ink"
            strokeWidth="1.5"
            strokeDasharray="1 9"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </m.div>
      <m.div
        className="absolute inset-0"
        {...intro({
          initial: { opacity: 0, rotate: -40 },
          animate: { opacity: 1, rotate: 0 },
          transition: { duration: 1, delay: 0.4, ease },
        })}
      >
        <svg className="hero-ring absolute inset-0" viewBox={`0 0 ${RING} ${RING}`} aria-hidden="true">
          <defs>
            <path id="hero-ring-path" d={ringPath} />
          </defs>
          <text className="fill-muted text-[15.5px] font-medium uppercase tracking-[4.8px] transition-[fill] duration-300 group-hover:fill-accent-ink">
            {/* Equal gaps between words, with a star centered in each gap. */}
            {hero.ring.map((w, i) => (
              <textPath
                key={w}
                ref={(el) => {
                  refs.current[i] = el
                }}
                href="#hero-ring-path"
                startOffset={ringOffset(layout.words[i])}
                textAnchor="middle"
              >
                {w}
              </textPath>
            ))}
            {hero.ring.map((w, i) => (
              <textPath
                key={`star-${w}`}
                href="#hero-ring-path"
                startOffset={ringOffset(layout.stars[i])}
                textAnchor="middle"
                className="fill-accent-ink"
              >
                ✦
              </textPath>
            ))}
          </text>
        </svg>
      </m.div>
      <div className="absolute h-[78%] w-[78%] rounded-full bg-bg" />
      <m.img
        {...intro({
          initial: { opacity: 0, scale: 0.85 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.7, delay: 0.1, ease },
        })}
        src={site.headshot}
        alt={site.headshotAlt}
        width={800}
        height={800}
        fetchPriority="high"
        className="relative h-[73.3%] w-[73.3%] rounded-full object-cover object-[50%_30%] shadow-[0_14px_32px_rgb(27_34_54/0.18)]"
      />
    </div>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4 7l8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v12M7 10l5 5 5-5M5 21h14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

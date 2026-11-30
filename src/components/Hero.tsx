import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { hero, site } from '../content'
import { buttonStyles } from './buttonStyles'

const RING = 300
const RING_R = 124
// The ring path starts on the left and runs clockwise, so text reads along the top first.
const ringPath = `M${RING / 2},${RING / 2} m-${RING_R},0 a${RING_R},${RING_R} 0 1,1 ${RING_R * 2},0 a${RING_R},${RING_R} 0 1,1 -${RING_R * 2},0`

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
    // Shorter than the viewport so the top of Selected work shows below it.
    <section
      id="top"
      className="mx-auto flex max-w-content flex-col items-center px-4 pb-10 pt-6 text-center sm:px-6 md:pb-10 md:pt-6 print:py-6"
    >
      <Portrait />

      <m.p {...enter(0)} className="mt-3 font-display text-2xl italic text-muted">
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
      {/* TODO(Julia): optional one-line tagline in my own words */}
      <m.p {...enter(3)} className="mt-3 max-w-[44rem] text-lg leading-relaxed">
        {hero.intro.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </m.p>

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
    </section>
  )
}

/**
 * Headshot inside a slowly turning ring of words. Hovering pauses it.
 * On load a line draws around the photo, then the dotted ring and the words fade in.
 */
function Portrait() {
  const reduce = useReducedMotion() ?? false
  const intro = (props: object) => (reduce ? {} : props)
  return (
    <div className="hero-portrait group relative flex aspect-square w-full max-w-[clamp(120px,19svh,168px)] shrink-0 items-center justify-center overflow-hidden rounded-full print:hidden">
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
          <text className="fill-muted text-[13px] font-medium uppercase tracking-[4.4px] transition-[fill] duration-300 group-hover:fill-accent-ink">
            <textPath href="#hero-ring-path" textLength={2 * Math.PI * RING_R} lengthAdjust="spacing">
              {hero.ring.map((w) => (
                <tspan key={w}>
                  {w} <tspan className="fill-accent-ink">✦</tspan>{' '}
                </tspan>
              ))}
            </textPath>
          </text>
        </svg>
      </m.div>
      <div className="absolute h-[70.7%] w-[70.7%] rounded-full bg-bg" />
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
        className="relative h-2/3 w-2/3 rounded-full object-cover object-[50%_30%] shadow-[0_14px_32px_rgb(27_34_54/0.18)]"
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

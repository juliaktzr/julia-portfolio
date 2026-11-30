import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { notFound, site } from './content'
import { buttonStyles } from './components/buttonStyles'

const btn = 'inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors'

/** A small, still version of the hero: the ringed headshot, then where to go next. */
function NotFound() {
  const path = typeof location !== 'undefined' ? location.pathname : '/'
  return (
    <main className="mx-auto flex min-h-svh max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div className="relative flex h-32 w-32 items-center justify-center">
        <svg className="absolute inset-0" viewBox="0 0 128 128" aria-hidden="true">
          <circle
            cx="64"
            cy="64"
            r="62"
            fill="none"
            className="stroke-accent-ink"
            strokeWidth="1.5"
            strokeDasharray="1 7"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
        <img
          src={site.headshot}
          alt={site.headshotAlt}
          width={104}
          height={104}
          className="h-[104px] w-[104px] rounded-full object-cover object-[50%_30%] shadow-[0_12px_28px_rgb(27_34_54/0.18)]"
        />
      </div>

      <p className="mt-8 text-[0.8125rem] uppercase tracking-[0.12em] text-muted">
        {notFound.label} · {site.name}
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,3.5rem)] font-semibold leading-tight">
        {notFound.title}
      </h1>
      <p className="mt-3 max-w-[65ch] text-lg text-muted">
        {notFound.body} <span className="inline-block max-w-full break-all">({path})</span>
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/" className={`${btn} ${buttonStyles.primary}`}>
          <span aria-hidden="true">←&nbsp;</span>
          {notFound.home}
        </a>
        <a href={notFound.work.href} className={`${btn} ${buttonStyles.secondary}`}>
          {notFound.work.label}
        </a>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { notFound } from './content'
import { buttonStyles } from './components/buttonStyles'

const btn = 'inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors'

/** Where to go next: home first, then the pages people usually want. */
function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-muted">{notFound.label}</p>
      <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,3.5rem)] font-semibold leading-tight">
        {notFound.title}
      </h1>
      <p className="mt-3 max-w-[65ch] text-lg text-muted">{notFound.body}</p>

      <div className="mt-8">
        <a href="/" className={`${btn} ${buttonStyles.primary}`}>
          <span aria-hidden="true">←&nbsp;</span>
          {notFound.home}
        </a>
      </div>
      <ul className="mt-4 flex max-w-[48rem] flex-wrap justify-center gap-3">
        {notFound.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className={`${btn} ${buttonStyles.secondary}`}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
)

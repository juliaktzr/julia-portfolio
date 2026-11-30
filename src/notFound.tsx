import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { notFound, site } from './content'
import { buttonStyles } from './components/buttonStyles'

const btn = 'inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors'

/** A photo from somewhere real, then where to go next. */
function NotFound() {
  const path = typeof location !== 'undefined' ? location.pathname : '/'
  const { photo } = notFound
  return (
    <main className="mx-auto flex min-h-svh max-w-content flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <figure className="w-[280px] max-w-full">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="h-auto w-full rounded-[12px] object-cover shadow-[0_12px_28px_rgb(27_34_54/0.18)]"
        />
        <figcaption className="mt-2 text-sm text-muted">{notFound.caption}</figcaption>
      </figure>

      <p className="mt-8 text-[0.8125rem] uppercase tracking-[0.12em] text-muted">
        {notFound.label} · {site.name}
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,3.5rem)] font-semibold leading-tight">
        {notFound.title}
      </h1>
      <p className="mt-3 max-w-[65ch] text-lg text-muted">{notFound.body}</p>
      <p className="mt-2 max-w-full break-all text-sm text-muted">{path}</p>

      <div className="mt-8">
        <a href="/" className={`${btn} ${buttonStyles.primary}`}>
          <span aria-hidden="true">←&nbsp;</span>
          {notFound.home}
        </a>
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
        {notFound.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-accent-ink underline-offset-4 hover:underline">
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

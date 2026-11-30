import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { notFound, site } from './content'

function NotFound() {
  const path = typeof location !== 'undefined' ? location.pathname : '/'
  return (
    <main className="mx-auto flex min-h-svh max-w-content flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-[0.8125rem] uppercase tracking-[0.12em] text-muted">{site.name}</p>
      <h1 className="mt-3 font-display text-5xl font-semibold">{notFound.title}</h1>
      <p className="mt-4 max-w-[65ch] text-lg text-muted">
        {notFound.body} <span className="break-all">({path})</span>
      </p>
      <a
        href="/"
        className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-accent px-6 font-medium text-bg transition-colors hover:bg-text"
      >
        <span aria-hidden="true">←&nbsp;</span>
        {notFound.home}
      </a>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
)

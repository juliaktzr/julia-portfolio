import { contact, contactPhoto, footer, site } from '../content'
import { Section } from './Section'

export function Contact() {
  return (
    <Section
      id={contact.id}
      title={contact.title}
      intro={contact.body}
      tone="burgundy"
      className="print-hidden"
      backdrop={
        <div aria-hidden="true" className="print-hidden absolute inset-0">
          <img
            src={contactPhoto.src}
            srcSet={`${contactPhoto.srcSmall} 1200w, ${contactPhoto.src} ${contactPhoto.width}w`}
            sizes="100vw"
            alt=""
            width={contactPhoto.width}
            height={contactPhoto.height}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-burgundy/85" />
        </div>
      }
    >
      <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10">
        {contact.links.map((l) => {
          const external = l.href.startsWith('http')
          return (
            <li key={l.label}>
              <span className="block text-[0.8125rem] uppercase tracking-[0.12em] text-muted">{l.label}</span>
              <a
                href={l.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="break-all font-medium underline-offset-4 hover:underline"
              >
                {l.value}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          )
        })}
      </ul>
      <a
        href={site.resumeUrl}
        download={site.resumeFilename}
        className="print-hidden mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-ivory px-6 font-medium text-burgundy transition-colors hover:bg-blush"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
        </svg>
        {contact.resumeLabel}
        <span className="sr-only"> (PDF)</span>
      </a>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="tone-navy">
      <div className="mx-auto max-w-content px-4 py-6 text-sm text-muted sm:px-6">
        <p>{footer.line}</p>
      </div>
    </footer>
  )
}

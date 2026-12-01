import { lazy, Suspense, useState } from 'react'
import { about, aboutPhotos, leadership, photos, type Photo } from '../content'
import { PhotoViewer, type Gallery } from './PhotoViewer'
import { Section } from './Section'

// The basemap is about 60 KB of path data, so it loads in its own chunk.
const TravelMap = lazy(() => import('./TravelMap').then((mod) => ({ default: mod.TravelMap })))

/** Languages, leadership, and interests on the left (wider); the travel map and photos on the right. */
export function AboutMe() {
  const [active, setActive] = useState<string | null>(null)
  const [gallery, setGallery] = useState<Gallery | null>(null)

  // A photo opens with the rest of that place's photos, like a city on the map.
  const open = (ph: Photo) => {
    const shots = photos.filter((p) => p.place === ph.place)
    setGallery({ title: ph.place, photos: shots, start: Math.max(shots.indexOf(ph), 0) })
  }

  return (
    <Section id={about.id} title={about.title} className="border-t border-line">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 print:flex print:flex-col">
          <h3 className="font-display text-2xl font-semibold print:mt-4">{about.languages.title}</h3>
          <ul className="mt-4 grid gap-3 border-y border-line py-6 sm:grid-cols-3 sm:gap-4">
            {about.languages.items.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4 sm:block">
                <p className="font-display text-[1.75rem] font-semibold leading-tight">{l.name}</p>
                <p className="text-[0.8125rem] uppercase tracking-[0.1em] text-muted sm:mt-1">{l.level}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 font-display text-2xl font-semibold print:-order-1 print:mt-0">{leadership.title}</h3>
          <ul className="mt-4 border-t border-line print:-order-1">
            {leadership.items.map((item) => (
              <li key={item.org} className="border-b border-line py-6">
                <p className="font-display text-[1.375rem] font-semibold leading-snug">{item.org}</p>
                <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.1em] text-muted">
                  {item.role} · {item.period}
                </p>
                {'highlight' in item && (
                  <p className="mt-2 font-semibold text-accent-ink">{item.highlight}</p>
                )}
                {'detail' in item && <p className="mt-2 text-muted">{item.detail}</p>}
              </li>
            ))}
          </ul>

          <div className="print-hidden mt-10">
            <p className="text-[0.8125rem] uppercase tracking-[0.1em] text-muted">{about.interests.label}</p>
            <p className="mt-2 font-display text-[1.5rem] italic leading-snug">
              {about.interests.items.map((item, i) => (
                <span key={item}>
                  {i > 0 && (
                    <>
                      {' '}
                      <span aria-hidden="true" className="mx-1.5 text-accent-ink">
                        ·
                      </span>
                      <span className="sr-only">,</span>{' '}
                    </>
                  )}
                  <span className="whitespace-nowrap">{item}</span>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="print-hidden lg:col-span-5">
          <Suspense fallback={<div className="print-hidden aspect-[10/7] rounded-xl bg-surface" />}>
            <TravelMap active={active} onActive={setActive} onOpen={setGallery} />
          </Suspense>
          <div className="print-hidden mt-4">
            <PhotoButton photo={aboutPhotos.lead} onOpen={open} className="aspect-[3/1] w-full" />
            {/* Scrolls sideways on phones; a row of three from sm up. */}
            <div className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
              {aboutPhotos.strip.map((ph) => (
                <PhotoButton
                  key={ph.src}
                  photo={ph}
                  onOpen={open}
                  className="aspect-[4/3] w-[62%] shrink-0 snap-start sm:w-auto"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <PhotoViewer gallery={gallery} onClose={() => setGallery(null)} />
    </Section>
  )
}

function PhotoButton({
  photo: ph,
  onOpen,
  className,
}: {
  photo: Photo
  onOpen: (ph: Photo) => void
  className: string
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(ph)}
      className={`group relative block overflow-hidden rounded-xl ${className}`}
    >
      <img
        src={ph.src}
        alt={ph.alt}
        width={ph.width}
        height={ph.height}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span className="sr-only">. Open {ph.place} photos</span>
    </button>
  )
}

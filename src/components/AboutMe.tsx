import { lazy, Suspense, useState } from 'react'
import { about, aboutPhotos, leadership, photos, type Photo } from '../content'
import { PhotoViewer, type Gallery } from './PhotoViewer'
import { Section } from './Section'

// The basemap is about 60 KB of path data, so it loads in its own chunk.
const TravelMap = lazy(() => import('./TravelMap').then((mod) => ({ default: mod.TravelMap })))

/** Leadership on the left (wider); travel, languages, and interests on the right. */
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
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h3 className="font-display text-2xl font-semibold">{leadership.title}</h3>
          <ul className="mt-4 border-t border-line">
            {leadership.items.map((item) => (
              <li key={item.org} className="border-b border-line py-5">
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
        </div>

        <div className="lg:col-span-5">
          <Suspense fallback={<div className="print-hidden aspect-[10/7] rounded-xl bg-surface" />}>
            <TravelMap active={active} onActive={setActive} onOpen={setGallery} />
          </Suspense>
          <div className="print-hidden mt-4 grid grid-cols-3 gap-3">
            <PhotoButton photo={aboutPhotos.lead} onOpen={open} className="col-span-3 aspect-[2/1]" />
            {aboutPhotos.strip.map((ph) => (
              <PhotoButton key={ph.src} photo={ph} onOpen={open} className="aspect-square" />
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">{about.languages}</p>
          <p className="mt-2 text-sm text-muted">{about.interests}</p>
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
      aria-label={`${ph.alt}. Open ${ph.place} photos`}
      className={`group block overflow-hidden rounded-xl ${className}`}
    >
      <img
        src={ph.src}
        alt=""
        width={ph.width}
        height={ph.height}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </button>
  )
}

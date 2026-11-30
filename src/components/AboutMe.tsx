import { lazy, Suspense, useState } from 'react'
import { about, leadership } from '../content'
import { PhotoViewer, type Gallery } from './PhotoViewer'
import { Section } from './Section'

// The basemap is about 60 KB of path data, so it loads in its own chunk.
const TravelMap = lazy(() => import('./TravelMap').then((mod) => ({ default: mod.TravelMap })))

/** Leadership on the left; travel, languages, and interests on the right. */
export function AboutMe() {
  const [active, setActive] = useState<string | null>(null)
  const [gallery, setGallery] = useState<Gallery | null>(null)

  return (
    <Section id={about.id} eyebrow={about.eyebrow} title={about.title}>
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          <h3 className="font-display text-xl font-semibold">{leadership.title}</h3>
          <ul className="mt-4 border-t border-line">
            {leadership.items.map((item) => (
              <li key={item.org} className="border-b border-line py-4">
                <p className="font-semibold leading-snug">{item.org}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {item.role}, {item.period}
                </p>
                {'highlight' in item && <p className="mt-2 font-semibold">{item.highlight}</p>}
                {'detail' in item && <p className="mt-2 text-muted">{item.detail}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Suspense fallback={<div className="print-hidden aspect-[10/7] rounded-xl border border-line" />}>
            <TravelMap active={active} onActive={setActive} onOpen={setGallery} />
          </Suspense>
          <p className="mt-6 text-sm text-muted">{about.languages}</p>
          <p className="mt-2 text-sm text-muted">{about.interests}</p>
        </div>
      </div>
      <PhotoViewer gallery={gallery} onClose={() => setGallery(null)} />
    </Section>
  )
}

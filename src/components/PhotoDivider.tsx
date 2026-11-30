import type { WidePhoto } from '../content'

/** A full-width photo band between two sections. */
export function PhotoDivider({ photo }: { photo: WidePhoto }) {
  return (
    <div className="print-hidden relative h-[180px] overflow-hidden md:h-[280px]">
      <img
        src={photo.src}
        srcSet={`${photo.srcSmall} 1200w, ${photo.src} ${photo.width}w`}
        sizes="100vw"
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      {/* A navy wash, strongest at the top, blends the photo out of the Selected work band above it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-navy/65 via-navy/30 to-navy/5"
      />
    </div>
  )
}

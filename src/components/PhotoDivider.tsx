import type { WidePhoto } from '../content'

/** A full-width photo band between two sections. */
export function PhotoDivider({ photo }: { photo: WidePhoto }) {
  return (
    <div className="print-hidden h-[180px] overflow-hidden md:h-[280px]">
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
    </div>
  )
}

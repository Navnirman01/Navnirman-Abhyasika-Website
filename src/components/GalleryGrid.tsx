import { useState } from 'react';
import Lightbox from './Lightbox';

export interface GalleryImg { src: string; alt: string; w?: number; h?: number }

export default function GalleryGrid({ images, masonry = false }: { images: GalleryImg[]; masonry?: boolean }) {
  const [open, setOpen] = useState<GalleryImg | null>(null);
  return (
    <>
      <ul className={masonry ? 'columns-1 gap-4 sm:columns-2 md:columns-3' : 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'}>
        {images.map((g) => (
          <li key={g.src} className={masonry ? 'mb-4 break-inside-avoid' : ''}>
            <button onClick={() => setOpen(g)} className="group block w-full overflow-hidden rounded-2xl shadow-soft ring-1 ring-navy/5 active:scale-[0.99]" aria-label={`Open: ${g.alt}`}>
              <img src={g.src} alt={g.alt} width={g.w ?? 800} height={g.h ?? 640} loading="lazy" className="aspect-[5/4] w-full object-cover transition duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      {open && <Lightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
    </>
  );
}

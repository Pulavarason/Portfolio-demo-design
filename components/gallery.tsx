'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages, type GalleryImage } from '@/lib/content';
import { MaskedLine, Reveal } from '@/components/reveal';

function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const prev = useCallback(
    () => onNavigate((index - 1 + images.length) % images.length),
    [index, images.length, onNavigate]
  );
  const next = useCallback(
    () => onNavigate((index + 1) % images.length),
    [index, images.length, onNavigate]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  /* swipe support */
  const touchStart = useRef<number | null>(null);

  const image = images[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-black/95"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <button
        aria-label="Close viewer"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black"
      >
        <X size={18} />
      </button>

      <button
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black md:left-8"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black md:right-8"
      >
        <ChevronRight size={18} />
      </button>

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[82vh] w-full max-w-4xl px-4"
        style={{ aspectRatio: image.ratio.replace(' / ', '/') }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
          touchStart.current = null;
        }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="90vw"
          className="object-contain"
        />
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[12px] tracking-[0.3em] text-white/70">
        {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <div className="mb-16 flex items-end justify-between">
        <h2 className="display-section text-foreground">
          <MaskedLine text="Gallery" />
        </h2>
        <Reveal from="none">
          <span className="eyebrow">03 — Frames</span>
        </Reveal>
      </div>

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {galleryImages.map((img, i) => (
          <Reveal key={img.src} className="mb-6 break-inside-avoid">
            <button
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden"
              aria-label={`Open image: ${img.alt}`}
            >
              <div
                className="relative w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                style={{ aspectRatio: img.ratio.replace(' / ', '/') }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="grain-img object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            images={galleryImages}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

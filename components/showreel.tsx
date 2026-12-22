'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { showreelImage, artist } from '@/lib/content';
import { MaskedLine, Reveal } from '@/components/reveal';

export default function Showreel() {
  const [open, setOpen] = useState(false);

  return (
    <section id="showreel" className="relative py-28 md:py-40">
      <div className="mx-auto mb-14 max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display-section text-foreground">
            <MaskedLine text="Showreel" />
          </h2>
          <Reveal from="none">
            <span className="eyebrow">04 — In Motion</span>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="group relative aspect-video w-full overflow-hidden">
            <Image
              src={showreelImage}
              alt="Showreel thumbnail — on set"
              fill
              sizes="100vw"
              className="grain-img object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/30" />

            <button
              onClick={() => setOpen(true)}
              aria-label="Play showreel"
              className="absolute inset-0 flex flex-col items-center justify-center gap-6"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-black md:h-24 md:w-24">
                <Play size={26} className="ml-1" fill="currentColor" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.4em] text-white">
                Play Showreel — {new Date().getFullYear()}
              </span>
            </button>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            PLACEHOLDER — the showreel plays a sample video. Point the player at the real
            showreel file or YouTube embed when available.
          </p>
        </div>
      </Reveal>

      {open && (
        <div
          className="fixed inset-0 z-[180] flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Showreel player"
        >
          <button
            aria-label="Close player"
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black"
          >
            <X size={18} />
          </button>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-video w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* PLACEHOLDER reel — swap the src for the real video */}
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title={`${artist.name} — Showreel`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}

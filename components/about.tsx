'use client';

import Image from 'next/image';
import { artist, aboutImage } from '@/lib/content';
import { Reveal, MaskedLine, Parallax } from '@/components/reveal';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <div className="mb-16 flex items-end justify-between">
        <h2 className="display-section text-foreground">
          <MaskedLine text="About" />
        </h2>
        <Reveal from="none">
          <span className="eyebrow">01 — The Artist</span>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* portrait */}
        <div className="relative lg:col-span-5">
          <Reveal from="left">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={aboutImage}
                alt={`Portrait of ${artist.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="grain-img object-cover"
              />
            </div>
          </Reveal>
          <Parallax amount={30} className="absolute -bottom-8 -right-4 hidden md:block lg:-right-10">
            <span className="font-display text-7xl leading-none text-primary/70">
              {artist.firstName}
            </span>
          </Parallax>
        </div>

        {/* text */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="text-2xl leading-snug text-foreground md:text-3xl">
              {artist.introduction}
            </p>
          </Reveal>

          {artist.biography.map((para, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {para}
              </p>
            </Reveal>
          ))}

          {/* facts */}
          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-border pt-10 sm:grid-cols-2">
            <Reveal>
              <div>
                <p className="eyebrow mb-4">Languages</p>
                <ul className="space-y-2">
                  {artist.languages.map((l) => (
                    <li key={l} className="text-sm text-foreground">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="eyebrow mb-4">Interests</p>
                <ul className="space-y-2">
                  {artist.interests.map((it) => (
                    <li key={it} className="text-sm text-foreground">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className="mt-12 text-sm text-muted-foreground">
              Based in <span className="text-foreground">{artist.location}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

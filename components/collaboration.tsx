'use client';

import { ArrowUpRight } from 'lucide-react';
import { collaborationCategories, artist } from '@/lib/content';
import { MaskedLine, Reveal } from '@/components/reveal';
import MagneticButton from '@/components/magnetic-button';

export default function Collaboration() {
  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="bg-foreground py-28 text-background md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8 !text-background/60">06 — Collaboration</p>
            <h2 className="display-section text-background">
              <MaskedLine text="Let's create something" />
              <MaskedLine text="unforgettable." />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-10 max-w-md text-base leading-relaxed text-background/70">
                Open to select collaborations and engagements. If the project resonates,
                the conversation starts with a message.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-12">
                <MagneticButton>
                  <button
                    onClick={() => goTo('#contact')}
                    className="group flex items-center gap-3 bg-background px-8 py-4 text-[12px] uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Start a Conversation
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <ul className="divide-y divide-background/15 border-y border-background/15">
              {collaborationCategories.map((category, i) => (
                <Reveal key={category} delay={0.06 * i} from="none">
                  <li className="group flex items-center justify-between py-5">
                    <span className="text-sm uppercase tracking-[0.2em] text-background/90">
                      {category}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-background/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-background"
                    />
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <p className="mt-8 text-sm text-background/60">
                Or write directly —{' '}
                <a
                  href={`mailto:${artist.email}`}
                  className="link-editorial text-background"
                >
                  {artist.email}
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { timeline } from '@/lib/content';
import { MaskedLine, Reveal } from '@/components/reveal';

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mb-16 flex items-end justify-between">
        <h2 className="display-section text-foreground">
          <MaskedLine text="Experience" />
        </h2>
        <Reveal from="none">
          <span className="eyebrow">05 — The Path</span>
        </Reveal>
      </div>

      <div className="relative border-l border-border pl-8 md:pl-16">
        {timeline.map((item, i) => (
          <Reveal key={item.title} delay={0.05 * i}>
            <div className="group relative pb-16 last:pb-0">
              {/* node */}
              <span className="absolute -left-[37px] top-2 h-[9px] w-[9px] border border-primary bg-background transition-colors duration-300 group-hover:bg-primary md:-left-[69px]" />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <span className="font-display text-4xl text-primary/80 md:col-span-3 md:text-5xl">
                  {item.year}
                </span>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

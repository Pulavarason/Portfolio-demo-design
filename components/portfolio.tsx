'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects, artist, type Project } from '@/lib/content';
import { Reveal, MaskedLine } from '@/components/reveal';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';

const ratioClass: Record<Project['ratio'], string> = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[16/9]',
  square: 'aspect-square',
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const offset =
    project.ratio === 'tall'
      ? index % 2 === 0
        ? 'lg:mt-0'
        : 'lg:mt-24'
      : project.ratio === 'wide'
      ? 'lg:col-span-2'
      : '';

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className={`group block w-full text-left ${offset}`}
          aria-label={`Open details for ${project.title}`}
        >
          <div className="relative overflow-hidden">
            <div
              className={`relative w-full ${ratioClass[project.ratio]} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="grain-img object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="text-[11px] uppercase tracking-[0.3em] text-white">
                {project.role}
              </span>
              <span className="flex h-11 w-11 items-center justify-center bg-white text-black">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </div>
          <div className="mt-5 flex items-baseline justify-between border-b border-border pb-5">
            <div>
              <h3 className="font-display text-2xl text-foreground">{project.title}</h3>
              <p className="mt-1 text-[12px] uppercase tracking-[0.25em] text-muted-foreground">
                {project.category} · {project.role}
              </p>
            </div>
            <span className="text-sm text-muted-foreground">{project.year}</span>
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden border-border bg-background p-0 sm:rounded-none">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes="90vw"
            className="object-cover"
          />
        </div>
        <div className="p-8">
          <p className="eyebrow mb-3">
            {project.category} · {project.year}
          </p>
          <h3 className="font-display text-3xl text-foreground">{project.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <p className="mt-6 text-[12px] uppercase tracking-[0.25em] text-foreground">
            Role — {project.role}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display-section text-foreground">
          <MaskedLine text="Selected" />
          <MaskedLine text="Work" />
        </h2>
        <Reveal from="none">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Screen, stage and voice. A curated selection of placeholder credits — replace
            each with the real production, role and year.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={0.05 * (i % 2)}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-20 text-center text-[12px] uppercase tracking-[0.3em] text-muted-foreground">
          Full credits and showreel available on request —{' '}
          <a
            href={`mailto:${artist.email}`}
            className="link-editorial text-foreground"
          >
            {artist.email}
          </a>
        </p>
      </Reveal>
    </section>
  );
}

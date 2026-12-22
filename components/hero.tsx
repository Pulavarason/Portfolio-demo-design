'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { artist, heroImages, marqueeWords } from '@/lib/content';
import MagneticButton from '@/components/magnetic-button';

const ease = [0.22, 1, 0.36, 1] as const;
const D = 2.2; // preloader handoff delay

function HeroNameLine({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block will-change-transform"
        initial={{ y: '115%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%']);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" ref={sectionRef} className="relative min-h-screen overflow-hidden">
      {/* oversized name behind the image */}
      <motion.div
        style={{ y: textY }}
        className="pointer-events-none absolute inset-x-0 top-[16%] z-0 select-none px-4 md:px-10"
        aria-hidden
      >
        <div className="display-hero text-center text-foreground/[0.06] dark:text-foreground/[0.05]">
          {artist.firstName} {artist.lastName}
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-32 md:px-12 lg:grid-cols-12 lg:gap-6 lg:pt-40 min-h-screen">
        {/* text column */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: D, ease }}
            className="eyebrow mb-8"
          >
            {artist.profession} — {artist.location}
          </motion.p>

          <h1 className="display-hero text-foreground">
            <HeroNameLine text={artist.firstName} delay={D + 0.1} />
            <HeroNameLine
              text={artist.lastName}
              delay={D + 0.25}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: D + 0.55, ease }}
            className="mt-10 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            {artist.introduction}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: D + 0.7, ease }}
            className="mt-12 flex flex-wrap items-center gap-6"
          >
            <MagneticButton>
              <button
                onClick={() => scrollTo('#portfolio')}
                className="group flex items-center gap-3 bg-foreground px-8 py-4 text-[12px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View Portfolio
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button
                onClick={() => scrollTo('#contact')}
                className="link-editorial text-[12px] uppercase tracking-[0.25em] text-foreground"
              >
                Get in Touch
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* image column */}
        <div className="relative order-1 lg:order-2 lg:col-span-5">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.3, delay: D + 0.35, ease }}
            className="relative aspect-[3/4] w-full overflow-hidden"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-[-14%]">
              <Image
                src={heroImages.main}
                alt={`${artist.name} — cinematic portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="grain-img object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </motion.div>

          {/* floating secondary frame */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 3 }}
            transition={{ duration: 1.1, delay: D + 0.8, ease }}
            className="absolute -bottom-10 -left-6 hidden w-44 overflow-hidden shadow-2xl md:block lg:-left-16 lg:w-52"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={heroImages.secondary}
                alt="Editorial black and white portrait"
                fill
                sizes="220px"
                className="grain-img object-cover"
              />
            </div>
          </motion.div>

          {/* vertical label */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: D + 1, duration: 1 }}
            className="vertical-text absolute -right-4 top-1/2 hidden -translate-y-1/2 text-[11px] uppercase tracking-[0.4em] text-muted-foreground lg:block"
          >
            Est. Portfolio — MMXXVI
          </motion.span>
        </div>
      </div>

      {/* scroll indicator */}
      <motion.button
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 1.1, duration: 1 }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Scroll</span>
        <span className="h-14 w-px overflow-hidden bg-border">
          <span className="block h-full w-full animate-scroll-line bg-foreground" />
        </span>
        <ArrowDown size={14} className="text-muted-foreground" />
      </motion.button>

      {/* marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 1.2, duration: 1 }}
        className="absolute bottom-0 left-0 z-10 w-full border-t border-border bg-background/60 backdrop-blur-sm"
        aria-hidden
      >
        <div className="flex overflow-hidden py-4">
          <div className="flex w-max animate-marquee gap-12 pr-12">
            {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map(
              (word, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap text-[12px] uppercase tracking-[0.35em] text-muted-foreground"
                >
                  {word} <span className="ml-12 text-primary">·</span>
                </span>
              )
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

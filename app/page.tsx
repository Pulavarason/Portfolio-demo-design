'use client';

import { useEffect } from 'react';
import Preloader from '@/components/preloader';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import About from '@/components/about';
import Portfolio from '@/components/portfolio';
import Showreel from '@/components/showreel';
import Gallery from '@/components/gallery';
import Experience from '@/components/experience';
import Collaboration from '@/components/collaboration';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Page() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lenis: { destroy: () => void } | null = null;
    let rafId = 0;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const instance = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis = instance;
      const raf = (time: number) => {
        instance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <Preloader />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Showreel />
        <Gallery />
        <Experience />
        <Collaboration />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

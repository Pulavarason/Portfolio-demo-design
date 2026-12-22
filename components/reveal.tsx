'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';

type Props = {
  children: ReactNode;
  className?: string;
  /* direction the element travels in from */
  from?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
};

/* Scroll-triggered entrance reveal, applied once. */
export function Reveal({ children, className, from = 'up', delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const distances = { up: 48, down: -48, left: 48, right: -48, none: 0 };
    const dx = from === 'left' ? distances.left : from === 'right' ? distances.right : 0;
    const dy = from === 'up' ? distances.up : from === 'down' ? distances.down : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x: dx, y: dy },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1.1,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [from, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* Masked line reveal for display typography. */
export function MaskedLine({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          delay,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [delay]);

  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span ref={ref} className={`block will-change-transform ${className ?? ''}`}>
        {text}
      </span>
    </span>
  );
}

/* Subtle vertical parallax applied to an element while scrolling past. */
export function Parallax({
  children,
  className,
  amount = 60,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -amount },
        {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

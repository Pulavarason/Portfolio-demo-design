'use client';

import { useEffect, useRef } from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
};

/* Wraps a button and pulls it gently toward the cursor on hover (desktop only). */
export default function MagneticButton({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const xTo = (dx: number) => (el.style.transform = `translate(${dx}px, ${dyRef(dx)}px)`);
    let dy = 0;
    const dyRef = (dx: number) => dy;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const relX = e.clientX - (r.left + r.width / 2);
      const relY = e.clientY - (r.top + r.height / 2);
      dy = relY * 0.3;
      el.style.transition = 'transform 0.15s ease-out';
      el.style.transform = `translate(${relX * 0.3}px, ${relY * 0.3}px)`;
    };
    const onLeave = () => {
      dy = 0;
      el.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate(0, 0)';
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

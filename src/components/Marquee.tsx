'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';

/** Bandeau infini qui accélère (et change de sens) selon la vitesse de défilement. */
export function Marquee({ items, reverse = false, className = '', itemClassName = '', separator = '✦' }: {
  items: string[]; reverse?: boolean; className?: string; itemClassName?: string; separator?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const track = ref.current!.querySelector('.marquee-track')!;
    const tw = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, ease: 'none', duration: 28, repeat: -1 });
    ScrollTrigger.create({
      trigger: ref.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 5);
        const dir = self.direction;
        gsap.to(tw, { timeScale: dir * boost, duration: 0.25, overwrite: true, onComplete: () => { gsap.to(tw, { timeScale: dir, duration: 1.2 }); } });
      },
    });
  }, { scope: ref });

  const row = (
    <span className={itemClassName}>
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-10">{t}<b className="not-italic text-[0.55em] opacity-80">{separator}</b></span>
      ))}
    </span>
  );

  return (
    <div ref={ref} className={`marquee ${className}`} aria-hidden>
      <div className="marquee-track">{row}{row}</div>
    </div>
  );
}

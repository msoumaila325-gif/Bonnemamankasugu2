'use client';

/* Éléments flottants communs : toast, bouton WhatsApp, curseur doré + boutons magnétiques. */

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useShop } from '@/lib/shop';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

export const WHATSAPP_URL = 'https://wa.me/22370000000';

export function Toast() {
  const { toast } = useShop();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<typeof toast>(null);

  useEffect(() => {
    if (!toast) return;
    setShown(toast);
    const t = setTimeout(() => {
      if (ref.current && !prefersReducedMotion()) gsap.to(ref.current, { y: 20, autoAlpha: 0, duration: 0.4, onComplete: () => setShown(null) });
      else setShown(null);
    }, 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useGSAP(() => {
    if (shown && ref.current && !prefersReducedMotion()) gsap.fromTo(ref.current, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 });
  }, { dependencies: [shown?.key] });

  if (!shown) return null;
  return (
    <div ref={ref} role="status" className="pointer-events-none fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-charcoal text-surface pl-2 pr-5 py-2 rounded-sm shadow-xl border border-charcoal-soft">
      {shown.image && <span className="relative w-10 h-10 overflow-hidden rounded-sm"><Image src={shown.image} alt="" fill sizes="40px" className="object-cover" /></span>}
      <span className="text-body-md">{shown.text}</span>
    </div>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const pop = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (open && pop.current && !prefersReducedMotion()) {
      gsap.fromTo(pop.current, { y: 20, scale: 0.95, autoAlpha: 0, transformOrigin: 'bottom right' }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(1.6)' });
    }
  }, { dependencies: [open] });

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div ref={pop} className="w-72 bg-surface p-4 rounded-sm border border-hairline shadow-xl flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <p className="font-headline text-card-title text-ink">Besoin d&apos;aide pour choisir ?</p>
            <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="text-ink-muted hover:text-ink"><X size={16} /></button>
          </div>
          <p className="text-body-md text-ink-muted">Nos conseillers à Bamako vous orientent selon vos notes préférées.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 rounded-sm bg-forest text-surface text-center text-micro uppercase hover:bg-charcoal transition-colors">Discuter sur WhatsApp</a>
        </div>
      )}
      <button type="button" aria-label="Assistance WhatsApp" aria-expanded={open} onClick={() => setOpen((o) => !o)} data-magnetic className="w-14 h-14 rounded-full bg-forest hover:bg-charcoal text-surface flex items-center justify-center transition-colors shadow-lg">
        <MessageCircle size={24} strokeWidth={1.6} />
      </button>
    </div>
  );
}

/** Curseur doré qui suit la souris, s'agrandit sur les liens et affiche un libellé (data-cursor). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;
    const d = dot.current!, r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(d, 'x', { duration: 0.1 }), dy = gsap.quickTo(d, 'y', { duration: 0.1 });
    const rx = gsap.quickTo(r, 'x', { duration: 0.45 }), ry = gsap.quickTo(r, 'y', { duration: 0.45 });
    let shown = false;
    let magnet: HTMLElement | null = null;

    const move = (e: MouseEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      if (!shown) { shown = true; gsap.to([d, r], { autoAlpha: 1, duration: 0.3 }); }
      // Effet magnétique sur [data-magnetic]
      const m = (e.target as HTMLElement).closest<HTMLElement>('[data-magnetic]');
      if (magnet && magnet !== m) { gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }); }
      magnet = m;
      if (m) {
        const b = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - b.left - b.width / 2) * 0.35, y: (e.clientY - b.top - b.height / 2) * 0.35, duration: 0.6, ease: 'elastic.out(1,0.4)', overwrite: true });
      }
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button, input, select, label');
      const txt = t?.dataset.cursor;
      r.classList.toggle('is-label', !!txt);
      if (txt && label.current) label.current.textContent = txt;
      gsap.to(r, { width: txt ? 78 : t ? 56 : 38, height: txt ? 78 : t ? 56 : 38, duration: 0.3 });
    };
    const leave = () => { shown = false; gsap.to([d, r], { autoAlpha: 0, duration: 0.3 }); };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden />
      <div ref={ring} className="cursor-ring" aria-hidden><span ref={label} /></div>
    </>
  );
}

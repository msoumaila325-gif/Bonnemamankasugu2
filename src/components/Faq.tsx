'use client';

import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

export function FaqItem({ q, children }: { q: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const icon = useRef<SVGSVGElement>(null);
  const first = useRef(true);

  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    const d = prefersReducedMotion() ? 0 : 1;
    gsap.to(body.current, { height: open ? 'auto' : 0, duration: (open ? 0.5 : 0.4) * d, ease: open ? 'power3.out' : 'power3.inOut' });
    gsap.to(icon.current, { rotate: open ? 45 : 0, duration: 0.4 * d });
  }, { dependencies: [open], revertOnUpdate: false });

  return (
    <div className="faq-item">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-6 py-5 text-left font-headline text-card-title text-ink hover:text-gold-dark">
        {q}
        <Plus ref={icon} size={20} className="shrink-0 text-gold-dark" />
      </button>
      <div ref={body} className="h-0 overflow-hidden"><div className="pb-5 text-body-md text-ink-muted">{children}</div></div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, img } from '@/lib/products';
import { fcfa } from '@/lib/format';
import { searchProducts } from '@/lib/search';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { getLenis } from './SmoothScroll';
import { TLink, useTransition } from './Transition';

const POPULAR = ['Oud', 'Thiouraye', 'Musc', 'Bakhoor', 'Coffret'];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(open);
  const overlay = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const { navigate } = useTransition();
  const results = query.trim() ? searchProducts(query).slice(0, 6) : [];

  useEffect(() => { if (open) setVisible(true); }, [open]);

  useGSAP(() => {
    if (!visible || !overlay.current) return;
    const reduce = prefersReducedMotion();
    if (open) {
      getLenis()?.stop();
      setTimeout(() => input.current?.focus(), 50);
      if (!reduce) {
        gsap.fromTo(overlay.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
        gsap.fromTo('.search-panel', { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5 });
      }
    } else {
      getLenis()?.start();
      if (reduce) setVisible(false);
      else gsap.to(overlay.current, { autoAlpha: 0, duration: 0.25, onComplete: () => setVisible(false) });
    }
  }, { dependencies: [open, visible], scope: overlay });

  useGSAP(() => {
    if (results.length && !prefersReducedMotion()) gsap.from('.search-hit', { y: 12, autoAlpha: 0, stagger: 0.04, duration: 0.3 });
  }, { dependencies: [query], scope: overlay });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!visible) return null;

  return (
    <div
      ref={overlay}
      role="dialog" aria-modal="true" aria-label="Recherche"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 bg-charcoal/85 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-24 px-4 sm:px-6"
    >
      <div data-lenis-prevent className="search-panel w-full max-w-2xl bg-surface p-6 sm:p-8 rounded-sm border border-hairline flex flex-col gap-5 max-h-[80vh] overflow-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-section text-ink">Que recherchez-vous ?</h2>
          <button type="button" aria-label="Fermer" onClick={onClose} className="p-1 text-ink hover:text-gold-dark"><X size={26} strokeWidth={1.5} /></button>
        </div>
        <input
          ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && query.trim()) { onClose(); navigate(`/boutique?q=${encodeURIComponent(query)}`); } }}
          placeholder="Oud, Musc, Thiouraye, Bakhoor…"
          className="w-full px-4 py-3 rounded-sm border border-hairline text-ink text-body-md outline-none focus:border-gold"
        />
        {query.trim() && (
          <div className="flex flex-col divide-y divide-hairline">
            {results.length ? results.map((p) => (
              <TLink key={p.id} href={`/produit/${p.id}`} onClick={onClose} className="search-hit flex items-center gap-4 py-3 group">
                <span className="relative w-12 h-14 shrink-0 overflow-hidden rounded-sm"><Image src={img(p.img)} alt="" fill sizes="48px" className="object-cover" /></span>
                <span className="flex-1">
                  <span className="block font-headline text-card-title text-ink group-hover:text-gold-dark">{p.name}</span>
                  <span className="font-mono text-micro uppercase text-ink-muted">{CATEGORIES[p.cat]}</span>
                </span>
                <span className="font-mono text-body-md text-ink whitespace-nowrap">{fcfa(p.price)}</span>
              </TLink>
            )) : <p className="py-3 text-body-md text-ink-muted">Aucun résultat. Essayez « oud » ou « musc ».</p>}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-micro uppercase text-ink-muted mr-2">Populaires :</span>
          {POPULAR.map((t) => (
            <button key={t} type="button" onClick={() => setQuery(t)} className="px-3 py-1 rounded-full bg-cream text-ink text-micro uppercase hover:bg-gold">{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

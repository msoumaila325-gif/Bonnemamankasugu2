'use client';

import { useRef } from 'react';
import { CATEGORIES, type CategoryId } from '@/lib/products';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { TLink } from './Transition';
import { WHATSAPP_URL } from './Chrome';

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.footer-giant', { yPercent: 60, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer-giant', start: 'top 98%' } });
  }, { scope: ref });

  return (
    <footer ref={ref} className="bg-charcoal text-surface pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-charcoal-soft text-body-md">
        <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
          <span className="font-headline italic text-section">Bonnemamankasugu</span>
          <p className="text-offwhite/70">Parfums, oud, thiouraye et encens d&apos;exception au cœur de Bamako.</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-micro uppercase text-gold mb-1">Boutique</span>
          {(Object.keys(CATEGORIES) as CategoryId[]).map((k) => (
            <TLink key={k} href={`/boutique?cat=${k}`} className="text-offwhite/80 hover:text-gold">{CATEGORIES[k]}</TLink>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-micro uppercase text-gold mb-1">Informations</span>
          <TLink href="/maison" className="text-offwhite/80 hover:text-gold">À propos</TLink>
          <TLink href="/maison#faq" className="text-offwhite/80 hover:text-gold">Livraison</TLink>
          <TLink href="/maison#faq" className="text-offwhite/80 hover:text-gold">FAQ</TLink>
          <TLink href="/panier" className="text-offwhite/80 hover:text-gold">Mon panier</TLink>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-micro uppercase text-gold mb-1">Contact</span>
          <span className="text-offwhite/80">ACI 2000, Bamako, Mali</span>
          <span className="font-mono text-gold">+223 70 00 00 00</span>
          <span className="text-offwhite/80">bonjour@bonnemamankasugu.ml</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-micro uppercase text-gold mb-1">Réseaux</span>
          <a href="#" className="text-offwhite/80 hover:text-gold">Instagram</a>
          <a href="#" className="text-offwhite/80 hover:text-gold">Facebook</a>
          <a href="#" className="text-offwhite/80 hover:text-gold">TikTok</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-offwhite/80 hover:text-gold">WhatsApp</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10">
        <p className="footer-giant font-headline italic text-gold/90 leading-none whitespace-nowrap" style={{ fontSize: 'clamp(40px,11vw,170px)' }}>Bonnemamankasugu</p>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-6 text-center text-micro uppercase text-offwhite/60">
        © {new Date().getFullYear()} Bonnemamankasugu. Tous droits réservés.
      </div>
    </footer>
  );
}

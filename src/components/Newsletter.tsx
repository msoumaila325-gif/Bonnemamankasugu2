'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

/** Inscription à la newsletter — à brancher sur votre outil d'e-mailing (aucun envoi pour l'instant). */
export function Newsletter() {
  const [done, setDone] = useState(false);
  const msg = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    if (done && msg.current && !prefersReducedMotion()) gsap.from(msg.current, { y: 10, autoAlpha: 0, duration: 0.5 });
  }, { dependencies: [done] });

  if (done) return <p ref={msg} className="font-headline text-card-title text-forest">Merci ! Bienvenue dans le cercle Bonnemamankasugu.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mt-2 flex flex-col sm:flex-row items-stretch gap-3" data-fade>
      <label htmlFor="nl-email" className="sr-only">Adresse e-mail</label>
      <input id="nl-email" type="email" required placeholder="votre@email.com" className="flex-1 px-4 py-3 rounded-sm border border-hairline bg-surface text-ink text-body-md outline-none focus:border-gold" />
      <button type="submit" className="px-6 py-3 rounded-sm bg-charcoal hover:bg-charcoal-soft text-surface text-label uppercase transition-colors">Je m&apos;inscris</button>
    </form>
  );
}

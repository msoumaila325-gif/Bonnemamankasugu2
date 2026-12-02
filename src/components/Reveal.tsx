'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';

/**
 * Applique les animations au défilement à tout ce qu'il contient, d'après des attributs :
 *  data-split     titre révélé mot par mot (lignes masquées)
 *  data-fade      fondu vers le haut
 *  data-stagger   enfants en cascade
 *  data-clip      image dévoilée par un rideau
 *  data-parallax  parallaxe (valeur = amplitude en %)
 *  data-count     compteur (data-dec = décimales)
 *  data-intro     animé dès l'ouverture de la page (sans attendre le défilement)
 *  .product-card / .cat-card  cartes en cascade
 */
export function Reveal({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'main' | 'section' }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const root = ref.current;
    const q = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T & HTMLElement>(s));

    // Entrée de page, synchronisée avec le rideau
    const intro = q('[data-intro]');
    if (intro.length) gsap.from(intro, { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.9, delay: revealDelay() });

    q('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines,words', mask: 'lines', linesClass: 'line-mask', autoSplit: true,
        onSplit: (self) => gsap.from(self.words, {
          yPercent: 110, stagger: 0.04, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }),
      });
    });

    q('[data-fade]').forEach((el) => {
      gsap.from(el, { y: 40, autoAlpha: 0, scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    q('[data-stagger]').forEach((el) => {
      gsap.from(el.children, { y: 50, autoAlpha: 0, stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    q('[data-clip]').forEach((el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%' } });
      tl.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
      const img = el.querySelector('img');
      if (img) tl.from(img, { scale: 1.3, duration: 1.6, ease: 'expo.out' }, '<.2');
    });

    q('[data-parallax]').forEach((el) => {
      const amt = Number(el.dataset.parallax) || 10;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    q('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      const dec = Number(el.dataset.dec ?? 0);
      const o = { v: 0 };
      gsap.to(o, {
        v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' },
        onUpdate: () => { el.textContent = o.v.toFixed(dec).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); },
      });
    });

    q('.cat-card').forEach((c, i) => {
      gsap.from(c, { y: 80 + (i % 2) * 40, autoAlpha: 0, duration: 1.1, delay: (i % 6) * 0.07, scrollTrigger: { trigger: c, start: 'top 95%' } });
    });

    const cards = q('[data-cards] .product-card');
    if (cards.length) {
      gsap.set(cards, { y: 60, autoAlpha: 0 });
      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, stagger: 0.1, overwrite: true }),
      });
    }
  }, { scope: ref });

  return <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className}>{children}</Tag>;
}

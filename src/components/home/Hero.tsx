'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';
import { TLink } from '../Transition';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const split = SplitText.create('.hero-title', { type: 'lines,words', mask: 'lines', linesClass: 'line-mask' });
    gsap.timeline({ delay: revealDelay() })
      .from('.hero-eyebrow', { y: 20, autoAlpha: 0, duration: 0.7 })
      .from(split.words, { yPercent: 115, rotate: 4, stagger: 0.06, duration: 1.1, ease: 'power4.out' }, '<.1')
      .fromTo('.hero-media', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, '<')
      .from('.hero-media img', { scale: 1.35, duration: 1.8, ease: 'expo.out' }, '<.3')
      .from('.hero-text', { y: 24, autoAlpha: 0, duration: 0.8 }, '-=1.2')
      .from('.hero-cta > *', { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.7 }, '-=.9')
      .from('.hero-meta > *', { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, '-=.6')
      .from('.hero-badge', { x: -30, autoAlpha: 0, duration: 0.8 }, '-=.6')
      .from('.hero-scroll', { autoAlpha: 0, duration: 0.6 }, '-=.3');

    // Volutes de fumée au-dessus du brûleur
    gsap.utils.toArray<HTMLElement>('.smoke i').forEach((s, i) => {
      gsap.set(s, { left: `${20 + Math.random() * 30}%` });
      gsap.timeline({ repeat: -1, delay: i * 1.3 })
        .fromTo(s, { y: 0, x: 0, scale: 0.4, autoAlpha: 0 }, { y: '-120%', x: (Math.random() - 0.5) * 140, scale: 1.8, duration: 7, ease: 'sine.out' })
        .to(s, { autoAlpha: 0.9, duration: 2, ease: 'sine.inOut' }, 0)
        .to(s, { autoAlpha: 0, duration: 3, ease: 'sine.in' }, 3.5);
    });

    // Parallaxe au défilement
    const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero-media img', { yPercent: 14, ease: 'none', scrollTrigger: st });
    gsap.to('.hero-copy', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: st });
    gsap.to('.hero-scroll-line', { scaleY: 0, transformOrigin: 'bottom', repeat: -1, yoyo: true, duration: 1.2, ease: 'sine.inOut' });
  }, { scope: ref });

  return (
    <section ref={ref} className="relative bg-charcoal text-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[calc(100svh-73px)] py-14 lg:py-10">
        <div className="hero-copy lg:col-span-7 flex flex-col items-start gap-6 relative z-10">
          <span className="hero-eyebrow font-mono text-micro uppercase text-gold">Haute parfumerie · Bamako, Mali</span>
          <h1 className="hero-title font-headline text-hero-xl text-balance">
            Laissez une empreinte avant même de <em className="text-gold">parler.</em>
          </h1>
          <p className="hero-text text-body-lg text-offwhite/80 max-w-lg text-pretty">
            Parfums, oud, musc, thiouraye et encens soigneusement choisis pour révéler votre signature — et parfumer votre maison comme le veut la tradition.
          </p>
          <div className="hero-cta flex flex-wrap items-center gap-4 pt-2">
            <TLink href="/boutique" data-magnetic className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-gold hover:bg-offwhite text-charcoal text-label uppercase transition-colors">
              Découvrir la collection <ArrowRight size={16} />
            </TLink>
            <a href="#nouveautes" data-magnetic className="inline-flex items-center px-7 py-4 rounded-sm border border-gold/60 hover:border-gold hover:text-gold text-label uppercase transition-colors">
              Nouveautés
            </a>
          </div>
          <div className="hero-meta flex flex-wrap gap-x-8 gap-y-3 pt-6 text-micro uppercase text-offwhite/60 font-mono">
            <span>✦ Livraison 24h à Bamako</span><span>✦ Orange &amp; Moov Money</span><span>✦ Écrins offerts</span>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="hero-media relative aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-sm">
            <Image src="/img/hero-fumee.jpg" alt="Brûleur d'encens en laiton d'où s'élève une fumée parfumée" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover scale-[1.15]" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            <div className="smoke" aria-hidden><i /><i /><i /><i /><i /></div>
          </div>
          <div className="hero-badge absolute -left-6 bottom-10 hidden lg:flex flex-col bg-charcoal/90 border border-charcoal-soft px-5 py-4 rounded-sm">
            <span className="font-headline text-section text-gold">4,9/5</span>
            <span className="font-mono text-micro uppercase text-offwhite/60">+ de 1 200 avis</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-micro uppercase font-mono text-offwhite/50">
        Défiler<span className="hero-scroll-line block w-px h-10 bg-gold" />
      </div>
    </section>
  );
}

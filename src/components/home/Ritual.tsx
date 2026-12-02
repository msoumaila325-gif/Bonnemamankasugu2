'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

const STEPS = [
  { img: 'copeaux-oud.jpg', title: 'Choisir sa matière', text: 'Oud, bakhoor, thiouraye ou oliban : chaque matière raconte un moment de la journée.' },
  { img: 'bois-oud-bruleurs.jpg', title: 'Chauffer doucement', text: 'Un charbon bien rougi dans le brûleur, puis une pincée seulement : la chaleur douce révèle les notes.' },
  { img: 'hero-fumee.jpg', title: "Laisser s'élever", text: 'La fumée monte et voyage de pièce en pièce. Fermez les fenêtres quelques minutes.' },
  { img: 'thiouraye-nuit.jpg', title: 'Imprégner les tissus', text: 'Passez boubous et pagnes au-dessus du brûleur : le sillage tiendra plusieurs jours.' },
];

/** Section épinglée qui défile à l'horizontale sur grand écran. */
export function Ritual() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const wrap = ref.current!;
      const track = wrap.querySelector<HTMLElement>('.h-track')!;
      const dist = () => track.scrollWidth - wrap.clientWidth;
      const tween = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: wrap, pin: true, scrub: 1, start: 'top top', end: () => `+=${dist()}`, invalidateOnRefresh: true },
      });
      gsap.to('.h-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: () => `+=${dist()}`, scrub: true } });
      gsap.utils.toArray<HTMLElement>('.h-panel').forEach((panel) => {
        gsap.from(panel.querySelector('img'), { scale: 1.3, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        gsap.from(panel.querySelector('.h-num'), { xPercent: 60, autoAlpha: 0, scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 85%', toggleActions: 'play none none reverse' } });
      });
    });
    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray<HTMLElement>('.h-panel').forEach((panel) => {
        gsap.from(panel, { y: 60, autoAlpha: 0, scrollTrigger: { trigger: panel, start: 'top 88%' } });
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="bg-offwhite overflow-hidden lg:h-screen flex flex-col justify-center py-20 lg:py-0">
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-10 flex items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-micro uppercase text-gold-dark">L&apos;art de parfumer</span>
          <h2 className="font-headline text-section lg:text-section-lg text-ink" data-split>Le rituel en quatre gestes</h2>
        </div>
        <div className="hidden lg:block w-48 h-px bg-hairline"><div className="h-progress h-px bg-gold origin-left scale-x-0" /></div>
      </div>
      <div className="h-track flex flex-col lg:flex-row gap-8 will-change-transform px-6 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
        {STEPS.map((s, i) => (
          <article key={s.title} className="h-panel shrink-0 lg:w-[38vw] grid grid-cols-5 gap-5 items-end">
            <div className="col-span-3 relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image src={`/img/${s.img}`} alt={s.title} fill sizes="(min-width:1024px) 23vw, 60vw" className="object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-2 pb-2">
              <span className="h-num font-headline italic text-[64px] leading-none text-gold">0{i + 1}</span>
              <h3 className="font-headline text-card-title text-ink">{s.title}</h3>
              <p className="text-body-md text-ink-muted">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

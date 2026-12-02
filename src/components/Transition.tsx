'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ComponentProps, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion, setRevealAt } from '@/lib/gsap';
import { getLenis } from './SmoothScroll';

/** Après une navigation vers /page#ancre, descend jusqu'à l'ancre une fois le rideau levé. */
function scrollToHashSoon() {
  const hash = window.location.hash;
  if (!hash) return;
  setTimeout(() => {
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -80 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }, 1000);
}

/** Placé avant la page : son effet s'exécute avant ceux de la page (ordre des frères). */
function CurtainSync({ pathname, curtain, covered, mounted, lift }: {
  pathname: string;
  curtain: RefObject<HTMLDivElement | null>;
  covered: RefObject<boolean>;
  mounted: RefObject<boolean>;
  lift: (intro: boolean) => void;
}) {
  // Premier affichage + chaque changement de page
  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      covered.current = false;
      if (curtain.current) curtain.current.style.display = 'none';
      return;
    }
    if (!mounted.current) {
      mounted.current = true;
      const first = pathname === '/' && !sessionStorage.getItem('ms_intro');
      sessionStorage.setItem('ms_intro', '1');
      lift(first);
      scrollToHashSoon();
      return;
    }
    if (covered.current) {
      getLenis()?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      lift(false);
      scrollToHashSoon();
    } else {
      setRevealAt(performance.now());
    }
  }, [pathname, lift, curtain, covered, mounted]);

  return null;
}

const TransitionCtx = createContext<{ navigate: (href: string) => void }>({ navigate: () => {} });

/**
 * Rideau sombre qui couvre la page pendant la navigation, puis se lève
 * quand la nouvelle page est rendue. À la première visite de l'accueil,
 * il joue l'intro de marque « Bonnemamankasugu ».
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const covered = useRef(true);
  const mounted = useRef(false);

  const lift = useCallback((withIntro: boolean) => {
    const el = curtain.current;
    if (!el) return;
    el.classList.add('is-driven');
    const brand = el.querySelector('.curtain-brand') as HTMLElement;
    const sub = el.querySelector('.curtain-sub');
    const line = el.querySelector('.curtain-line');
    const tl = gsap.timeline({ onComplete: () => { covered.current = false; ScrollTrigger.refresh(); } });

    if (withIntro) {
      gsap.set([brand, sub], { autoAlpha: 1 });
      const split = SplitText.create(brand, { type: 'chars' });
      tl.from(split.chars, { yPercent: 110, autoAlpha: 0, stagger: 0.045, duration: 0.9, ease: 'power4.out' })
        .to(line, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, '-=.5')
        .to(sub, { opacity: 1, duration: 0.5 }, '-=.4')
        .to([...split.chars, sub], { yPercent: -110, autoAlpha: 0, stagger: 0.015, duration: 0.5, ease: 'power3.in' }, '+=.35')
        .to(line, { scaleX: 0, transformOrigin: 'right', duration: 0.5, ease: 'power3.in' }, '<')
        .add(() => split.revert());
    } else {
      gsap.set([brand, sub], { autoAlpha: 0 });
    }
    tl.to(el, { scaleY: 0, transformOrigin: 'top', duration: 0.85, ease: 'power4.inOut' });
    // Les pages démarrent leurs entrées quand le rideau est à moitié levé
    setRevealAt(performance.now() + (tl.duration() - 0.45) * 1000);
  }, []);

  const navigate = useCallback((href: string) => {
    const url = new URL(href, window.location.href);
    if (prefersReducedMotion() || url.pathname === window.location.pathname) {
      router.push(href, { scroll: url.pathname !== window.location.pathname });
      return;
    }
    router.prefetch(href);
    const el = curtain.current!;
    gsap.set(el.querySelectorAll('.curtain-brand, .curtain-sub'), { autoAlpha: 0 });
    gsap.fromTo(el, { scaleY: 0, transformOrigin: 'bottom' }, {
      scaleY: 1, duration: 0.6, ease: 'power4.inOut',
      onComplete: () => { covered.current = true; router.push(href); },
    });
  }, [router]);

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      <div id="curtain" ref={curtain} aria-hidden="true">
        <span className="curtain-brand">Bonnemamankasugu</span>
        <span className="curtain-line" />
        <span className="curtain-sub">Haute parfumerie · Bamako</span>
      </div>
      <CurtainSync pathname={pathname} curtain={curtain} covered={covered} mounted={mounted} lift={lift} />
      {children}
    </TransitionCtx.Provider>
  );
}

export const useTransition = () => useContext(TransitionCtx);

/** Lien interne qui passe par le rideau de transition. */
export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const { navigate } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (href.startsWith('#') || /^https?:/.test(href)) return;
    e.preventDefault();
    navigate(href);
  };
  return <Link href={href} onClick={handle} {...rest} />;
}

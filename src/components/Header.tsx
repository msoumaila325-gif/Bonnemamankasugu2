'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useShop } from '@/lib/shop';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';
import { TLink } from './Transition';
import { SearchModal } from './SearchModal';

const NAV: { href: string; label: string; match?: string }[] = [
  { href: '/', label: 'Accueil', match: '/' },
  { href: '/boutique', label: 'Boutique', match: '/boutique' },
  { href: '/boutique?cat=parfums', label: 'Parfums' },
  { href: '/boutique?cat=oud', label: 'Oud & Musc' },
  { href: '/boutique?cat=thiouraye', label: 'Thiouraye' },
  { href: '/boutique?cat=coffrets', label: 'Coffrets' },
  { href: '/maison', label: 'La Maison', match: '/maison' },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wish, hydrated } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.header-inner', { yPercent: -60, autoAlpha: 0, duration: 0.8, delay: revealDelay() });
    // Se cache en descendant, réapparaît en remontant
    ScrollTrigger.create({
      start: 'top -140', end: 'max',
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 140 && !drawer.current?.offsetHeight;
        gsap.to(header.current, { yPercent: hide ? -100 : 0, duration: 0.4, ease: 'power2.out', overwrite: true });
      },
      onLeaveBack: () => { gsap.to(header.current, { yPercent: 0, duration: 0.3, overwrite: true }); },
    });
  }, { scope: header });

  useGSAP(() => {
    if (!drawer.current || prefersReducedMotion()) return;
    if (menuOpen) {
      gsap.fromTo(drawer.current, { height: 0 }, { height: 'auto', duration: 0.5, ease: 'power3.out' });
      gsap.from(drawer.current.querySelectorAll('a'), { x: -20, autoAlpha: 0, stagger: 0.05, duration: 0.4, delay: 0.1 });
    }
  }, { dependencies: [menuOpen] });

  const isActive = (n: (typeof NAV)[number]) => n.match === pathname;

  return (
    <>
      <header ref={header} className="sticky top-0 z-40 bg-charcoal/95 backdrop-blur text-surface border-b border-charcoal-soft">
        <div className="header-inner max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className="lg:hidden text-surface hover:text-gold">
              {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
            </button>
            <TLink href="/" data-magnetic className="font-headline italic text-[22px] sm:text-[28px] leading-none whitespace-nowrap tracking-tight">Bonnemamankasugu</TLink>
          </div>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-5 xl:gap-7 text-micro uppercase text-offwhite whitespace-nowrap">
            {NAV.map((n) => (
              <TLink key={n.href} href={n.href} className={isActive(n) ? 'text-gold' : 'hover:text-gold transition-colors'}>{n.label}</TLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" aria-label="Rechercher" onClick={() => setSearchOpen(true)} className="p-2 text-offwhite hover:text-gold transition-colors">
              <Search size={18} strokeWidth={1.6} />
            </button>
            <TLink href="/panier?vue=favoris" aria-label="Favoris" className="relative p-2 text-offwhite hover:text-gold transition-colors">
              <Heart size={18} strokeWidth={1.6} />
              {hydrated && wish.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gold text-charcoal text-[10px] font-semibold flex items-center justify-center tabular-nums">{wish.length}</span>
              )}
            </TLink>
            <TLink id="cart-link" href="/panier" data-magnetic className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm border border-gold/60 hover:border-gold hover:text-gold transition-colors text-micro uppercase tabular-nums">
              <ShoppingBag id="cart-icon" size={15} className="text-gold" strokeWidth={1.8} />
              <span className="whitespace-nowrap"><span className="hidden xl:inline">Panier </span>({hydrated ? cartCount : 0})</span>
            </TLink>
          </div>
        </div>

        {menuOpen && (
          <div ref={drawer} className="lg:hidden overflow-hidden border-t border-charcoal-soft bg-charcoal">
            <div className="px-6 py-5 flex flex-col gap-4 text-label uppercase text-offwhite">
              {NAV.map((n) => (
                <TLink key={n.href} href={n.href} className={isActive(n) ? 'text-gold' : 'hover:text-gold'}>{n.label}</TLink>
              ))}
            </div>
          </div>
        )}
      </header>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

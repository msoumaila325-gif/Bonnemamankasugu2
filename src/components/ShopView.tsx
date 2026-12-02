'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES, FAMILIES, isCategory, type CategoryId, type Family } from '@/lib/products';
import { searchProducts } from '@/lib/search';
import { gsap, Flip, ScrollTrigger, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';
import { ProductCard } from './ProductCard';

type Sort = 'popular' | 'price-asc' | 'price-desc' | 'new';
type FlipState = ReturnType<typeof Flip.getState>;

const BUDGETS = [
  { value: Infinity, label: 'Tous les prix' },
  { value: 10000, label: "Jusqu'à 10 000 FCFA" },
  { value: 25000, label: "Jusqu'à 25 000 FCFA" },
  { value: 50000, label: "Jusqu'à 50 000 FCFA" },
];

export function ShopView() {
  const params = useSearchParams();
  const urlCat = params.get('cat');
  const [cat, setCat] = useState<CategoryId | 'all'>(isCategory(urlCat) ? urlCat : 'all');
  const [family, setFamily] = useState<Family | 'all'>('all');
  const [max, setMax] = useState(Infinity);
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [debounced, setDebounced] = useState(query);
  const [sort, setSort] = useState<Sort>(params.get('sort') === 'new' ? 'new' : 'popular');

  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<FlipState | null>(null);

  // Suit les liens du menu (?cat=…) quand on est déjà sur la boutique
  useEffect(() => { snapshot(); setCat(isCategory(urlCat) ? urlCat : 'all'); }, [urlCat]);
  useEffect(() => {
    const q = params.get('q');
    if (q !== null) { setQuery(q); setDebounced(q); }
  }, [params]);
  useEffect(() => {
    const t = setTimeout(() => { snapshot(); setDebounced(query); }, 200);
    return () => clearTimeout(t);
  }, [query]);

  const list = useMemo(() => {
    const filtered = searchProducts(debounced).filter((p) =>
      (cat === 'all' || p.cat === cat) && (family === 'all' || p.family === family) && p.price <= max);
    return filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'new') return Number(!!b.isNew) - Number(!!a.isNew) || b.popular - a.popular;
      return b.popular - a.popular;
    });
  }, [debounced, cat, family, max, sort]);

  /** Mémorise la position des cartes avant un changement, pour l'animation FLIP. */
  function snapshot() {
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll('.product-card'));
  }
  function update(fn: () => void) { snapshot(); fn(); }

  // Après le rendu : les cartes glissent vers leur nouvelle place
  useLayoutEffect(() => {
    const state = flipState.current;
    flipState.current = null;
    if (!state || !grid.current) return;
    Flip.from(state, {
      targets: grid.current.querySelectorAll('.product-card'),
      duration: 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.6, delay: 0.15 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [list]);

  // Garde l'URL partageable
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('cat'); url.searchParams.delete('q'); url.searchParams.delete('sort');
    if (cat !== 'all') url.searchParams.set('cat', cat);
    if (debounced) url.searchParams.set('q', debounced);
    if (sort !== 'popular') url.searchParams.set('sort', sort);
    window.history.replaceState(window.history.state, '', url);
  }, [cat, debounced, sort]);

  // Entrée de page
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const d = revealDelay();
    gsap.from('.shop-intro > *', { y: 30, autoAlpha: 0, stagger: 0.1, delay: d });
    gsap.from('.shop-aside > *', { x: -20, autoAlpha: 0, stagger: 0.06, duration: 0.6, delay: d + 0.2 });
    gsap.from('.product-card', { y: 50, autoAlpha: 0, stagger: 0.05, duration: 0.8, delay: d + 0.25 });
  }, { scope: root });

  const reset = () => update(() => { setCat('all'); setFamily('all'); setMax(Infinity); setQuery(''); setDebounced(''); setSort('popular'); });
  const select = 'px-3 py-2.5 rounded-sm border border-hairline bg-surface text-body-md outline-none focus:border-gold';

  return (
    <div ref={root}>
      <section className="bg-charcoal text-surface">
        <div className="shop-intro max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-14 lg:pt-20 flex flex-col gap-3">
          <span className="font-mono text-micro uppercase text-gold">Catalogue Bamako · {list.length} {list.length > 1 ? 'produits' : 'produit'}</span>
          <h1 className="font-headline text-hero-sm lg:text-hero-lg">{cat === 'all' ? 'La Boutique' : CATEGORIES[cat]}</h1>
          <p className="text-body-lg text-offwhite/75 max-w-xl">Parfums d&apos;auteur, oud, muscs, thiouraye, bakhoor et encens naturels livrés à Bamako.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <label className="relative flex-1">
            <span className="sr-only">Rechercher</span>
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un produit, une note…" className={`${select} w-full pl-10 py-3`} />
          </label>
          <select aria-label="Trier les produits" value={sort} onChange={(e) => update(() => setSort(e.target.value as Sort))} className={`${select} py-3`}>
            <option value="popular">Trier : Popularité</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="new">Nouveautés</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-10">
          <aside className="shop-aside flex flex-col gap-8 lg:sticky lg:top-24 self-start">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-micro uppercase text-gold-dark mb-1">Catégorie</span>
              <div className="flex flex-row flex-wrap lg:flex-col gap-1">
                {([['all', 'Toutes les catégories'], ...Object.entries(CATEGORIES)] as [CategoryId | 'all', string][]).map(([k, label]) => (
                  <button
                    key={k} type="button" aria-pressed={cat === k}
                    onClick={() => update(() => setCat(k))}
                    className={`text-left px-3 py-2 rounded-sm border text-body-md transition-colors ${cat === k ? 'bg-charcoal text-surface border-charcoal' : 'border-transparent text-ink hover:border-hairline'}`}
                  >{label}</button>
                ))}
              </div>
            </div>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-micro uppercase text-gold-dark">Famille olfactive</span>
              <select value={family} onChange={(e) => update(() => setFamily(e.target.value as Family | 'all'))} className={select}>
                <option value="all">Toutes les familles</option>
                {FAMILIES.map((f) => <option key={f}>{f}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-micro uppercase text-gold-dark">Budget maximum</span>
              <select value={String(max)} onChange={(e) => update(() => setMax(Number(e.target.value)))} className={select}>
                {BUDGETS.map((b) => <option key={b.label} value={String(b.value)}>{b.label}</option>)}
              </select>
            </label>
            <button type="button" onClick={reset} className="self-start text-label uppercase text-ink underline underline-offset-4 hover:text-gold-dark">Réinitialiser</button>
          </aside>

          <div>
            <div ref={grid} className="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {list.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 3} />)}
            </div>
            {list.length === 0 && (
              <div className="py-20 text-center flex flex-col gap-3">
                <p className="font-headline text-section text-ink">Aucun produit trouvé</p>
                <p className="text-body-md text-ink-muted">Essayez une autre catégorie ou un budget plus large.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

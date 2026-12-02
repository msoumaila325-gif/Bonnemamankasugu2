'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Gift, Truck } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getProduct, img } from '@/lib/products';
import { fcfa, rating, stars } from '@/lib/format';
import { useShop } from '@/lib/shop';
import { gsap, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';
import { ProductCard, WishButton } from './ProductCard';
import { TLink, useTransition } from './Transition';
import { Reveal } from './Reveal';

const TABS = [
  { id: 'desc', label: 'Description' },
  { id: 'usage', label: 'Conseils' },
  { id: 'delivery', label: 'Livraison' },
  { id: 'reviews', label: 'Avis' },
] as const;
type TabId = (typeof TABS)[number]['id'];

const REVIEWS = [
  { stars: 5, who: 'Moussa K. (Bamako)', text: 'Tenue exceptionnelle, même le lendemain sur les vêtements.' },
  { stars: 5, who: 'Aminata D. (ACI 2000)', text: 'Livré en 3 heures dans un magnifique écrin.' },
  { stars: 4, who: 'Fatoumata S. (Kalaban)', text: 'Très beau sillage, je recommande pour les cérémonies.' },
];

export function ProductView({ id }: { id: string }) {
  const p = getProduct(id)!;
  const { navigate } = useTransition();
  const { addToCart } = useShop();
  const sizes = p.sizes ?? [{ label: p.size, price: p.price, old: p.old }];
  const [size, setSize] = useState(sizes.find((s) => s.label === p.size) ?? sizes[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<TabId>('desc');
  const images = [p.img, ...(p.gallery ?? [])];
  const [current, setCurrent] = useState(images[0]);

  const root = useRef<HTMLDivElement>(null);
  const mainImg = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);
  const reduce = () => prefersReducedMotion();

  // Entrée de page
  useGSAP(() => {
    if (reduce()) return;
    gsap.timeline({ delay: revealDelay() })
      .from('.crumbs', { y: 20, autoAlpha: 0, duration: 0.6 })
      .fromTo('.main-img-wrap', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' }, '<')
      .from('.main-img-wrap img', { scale: 1.25, duration: 1.6, ease: 'expo.out' }, '<.2')
      .from('.thumb', { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.5 }, '-=1.2')
      .from('.p-info > *', { y: 24, autoAlpha: 0, stagger: 0.06, duration: 0.7 }, '<');
    gsap.from('.pyramid-row', { x: -30, autoAlpha: 0, stagger: 0.15, scrollTrigger: { trigger: '.pyramid', start: 'top 85%' } });
    gsap.from('.pyramid-bar', { scaleX: 0, transformOrigin: 'left', stagger: 0.15, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.pyramid', start: 'top 85%' } });
  }, { scope: root });

  // Prix qui « rebondit » quand il change
  useGSAP(() => {
    if (!reduce() && priceRef.current) gsap.fromTo(priceRef.current, { y: -6, autoAlpha: 0.3 }, { y: 0, autoAlpha: 1, duration: 0.35 });
  }, { dependencies: [size, qty] });

  useGSAP(() => {
    if (!reduce() && tabRef.current) gsap.from(tabRef.current, { y: 12, autoAlpha: 0, duration: 0.4 });
  }, { dependencies: [tab] });

  const showImage = (file: string) => {
    if (file === current) return;
    if (reduce() || !mainImg.current) return setCurrent(file);
    gsap.to(mainImg.current, {
      autoAlpha: 0, scale: 1.04, duration: 0.25,
      onComplete: () => { setCurrent(file); gsap.to(mainImg.current, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power2.out' }); },
    });
  };

  const similar = [
    ...PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id),
    ...PRODUCTS.filter((x) => x.cat !== p.cat && x.badge === 'Bestseller'),
  ].slice(0, 4);

  const btn = 'h-12 rounded-sm text-label uppercase transition-colors';

  return (
    <div ref={root} className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12">
      <nav aria-label="Fil d'Ariane" className="crumbs text-micro uppercase font-mono text-ink-muted mb-8 flex flex-wrap gap-2">
        <TLink href="/" className="hover:text-gold-dark">Accueil</TLink><span>/</span>
        <TLink href={`/boutique?cat=${p.cat}`} className="hover:text-gold-dark">{CATEGORIES[p.cat]}</TLink><span>/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0">
            {images.map((file, i) => (
              <button key={file} type="button" onClick={() => showImage(file)} aria-label={`Vue ${i + 1}`}
                className={`thumb relative w-20 aspect-square overflow-hidden rounded-sm border ${file === current ? 'border-gold' : 'border-hairline hover:border-gold'}`}>
                <Image src={img(file)} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
          <div className="main-img-wrap relative flex-1 aspect-[4/5] bg-cream overflow-hidden rounded-sm">
            <div ref={mainImg} className="absolute inset-0">
              <Image src={img(current)} alt={p.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="p-info lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24 self-start">
          <span className="font-mono text-micro uppercase text-gold-dark">{p.line}</span>
          <h1 className="font-headline text-hero-sm lg:text-hero-lg text-ink text-balance">{p.name}</h1>
          <div className="flex items-center gap-2 text-body-md">
            <span className="text-gold-dark" aria-hidden>{stars(p.rating)}</span>
            <span className="text-ink-muted">{rating(p.rating)}/5 · {p.reviews} avis vérifiés</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span ref={priceRef} className="font-mono text-[26px] font-semibold text-ink tabular-nums">{fcfa(size.price * qty)}</span>
            {size.old && <span className="font-mono text-body-md text-ink-muted line-through tabular-nums">{fcfa(size.old * qty)}</span>}
          </div>
          <p className="text-body-lg text-ink-muted text-pretty">{p.desc}</p>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-micro uppercase text-ink">Contenance</span>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button key={s.label} type="button" aria-pressed={s.label === size.label} onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-sm border text-label transition-colors ${s.label === size.label ? 'bg-charcoal text-surface border-charcoal' : 'border-hairline text-ink hover:border-charcoal'}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-stretch gap-3 pt-2">
            <div className="inline-flex items-center border border-hairline rounded-sm bg-surface">
              <button type="button" aria-label="Diminuer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-12 hover:bg-cream">−</button>
              <span className="w-8 text-center font-mono tabular-nums" aria-live="polite">{qty}</span>
              <button type="button" aria-label="Augmenter" onClick={() => setQty((q) => q + 1)} className="w-11 h-12 hover:bg-cream">+</button>
            </div>
            <button type="button" data-magnetic onClick={() => addToCart(p.id, { size: size.label, price: size.price, qty, fromImg: mainImg.current })}
              className={`${btn} flex-1 min-w-[180px] px-6 bg-charcoal hover:bg-gold hover:text-charcoal text-surface`}>
              Ajouter au panier
            </button>
            <div className="w-12 h-12 rounded-sm border border-hairline flex items-center justify-center"><WishButton id={p.id} name={p.name} /></div>
          </div>
          <button type="button" onClick={() => { addToCart(p.id, { size: size.label, price: size.price, qty }); navigate('/panier'); }}
            className={`${btn} border border-charcoal text-ink hover:bg-charcoal hover:text-surface`}>
            Acheter maintenant
          </button>
          <ul className="flex flex-col gap-1.5 text-body-md text-ink-muted pt-2">
            <li className="flex items-center gap-2"><Truck size={18} className="text-gold-dark" />Livraison le jour même à Bamako avant 15h</li>
            <li className="flex items-center gap-2"><Gift size={18} className="text-gold-dark" />Écrin cadeau offert</li>
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-20">
        <div className="pyramid lg:col-span-5 bg-charcoal text-surface p-8 rounded-sm flex flex-col gap-6">
          <span className="font-mono text-micro uppercase text-gold">Pyramide olfactive</span>
          {(['Notes de tête', 'Notes de cœur', 'Notes de fond'] as const).map((label, i) => (
            <div key={label} className="pyramid-row flex flex-col gap-2">
              <span className="font-headline text-card-title">{label}</span>
              <div className={`pyramid-bar h-px bg-gold ${['w-1/3', 'w-2/3', 'w-full'][i]}`} />
              <p className="text-body-md text-offwhite/75">{p.notes[i]}</p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-7">
          <div role="tablist" className="flex flex-wrap gap-6 border-b border-hairline mb-6">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`pb-3 -mb-px border-b-2 text-label uppercase transition-colors ${tab === t.id ? 'border-charcoal text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div ref={tabRef} role="tabpanel" className="text-body-lg text-ink-muted text-pretty">
            {tab === 'desc' && <p>{p.desc} Une création {p.family.toLowerCase()} sélectionnée par notre maison à Bamako.</p>}
            {tab === 'usage' && <p>Pour les parfums : vaporisez sur les points de pulsation (poignets, nuque) sans frotter, et sur le col du boubou pour prolonger la tenue. Pour l&apos;encens et le thiouraye : une petite pincée sur un charbon bien chaud suffit ; passez ensuite vos tissus au-dessus de la fumée.</p>}
            {tab === 'delivery' && <p>Livraison le jour même à Bamako (ACI 2000, Badalabougou, Hamdallaye, Hippodrome, Sotuba…) pour toute commande avant 15h. Offerte dès 40 000 FCFA. Expédition sous 48 à 72h vers Sikasso, Ségou, Kayes et Mopti. Paiement à la livraison, Orange Money ou Moov Money.</p>}
            {tab === 'reviews' && (
              <div className="flex flex-col gap-4 text-body-md">
                {REVIEWS.map((r) => (
                  <p key={r.who}><span className="text-gold-dark">{stars(r.stars)}</span> <strong className="text-ink">{r.who}</strong> — « {r.text} »</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Reveal as="section" className="mt-24">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-headline text-section lg:text-section-lg text-ink" data-split>Vous aimerez aussi</h2>
          <TLink href="/boutique" className="text-label uppercase text-ink hover:text-gold-dark">Toute la boutique →</TLink>
        </div>
        <div data-cards className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {similar.map((x) => <ProductCard key={x.id} p={x} />)}
        </div>
      </Reveal>
    </div>
  );
}

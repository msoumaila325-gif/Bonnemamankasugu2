'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { getProduct, img } from '@/lib/products';
import { fcfa } from '@/lib/format';
import { useShop } from '@/lib/shop';
import { gsap, useGSAP, prefersReducedMotion, revealDelay } from '@/lib/gsap';
import { getLenis } from './SmoothScroll';
import { ProductCard } from './ProductCard';
import { TLink } from './Transition';

type View = 'cart' | 'checkout' | 'confirm' | 'wishlist';
type Delivery = 'standard' | 'express' | 'retrait';

const FREE_FROM = 40000;
const DELIVERIES: { id: Delivery; title: string; note: string }[] = [
  { id: 'standard', title: 'Livraison standard (24h)', note: 'Bamako · offerte dès 40 000 FCFA, sinon 1 500 FCFA' },
  { id: 'express', title: 'Livraison express (3h)', note: '2 500 FCFA' },
  { id: 'retrait', title: 'Retrait en boutique', note: 'ACI 2000 · gratuit' },
];
const PAYMENTS = ['Paiement à la livraison', 'Orange Money', 'Moov Money'];

const deliveryFee = (d: Delivery, subtotal: number) =>
  d === 'express' ? 2500 : d === 'retrait' ? 0 : subtotal >= FREE_FROM ? 0 : 1500;

const input = 'px-4 py-3 rounded-sm border border-hairline bg-surface text-body-md normal-case tracking-normal text-ink outline-none focus:border-gold';
const darkBtn = 'rounded-sm bg-charcoal hover:bg-gold hover:text-charcoal text-surface text-label uppercase transition-colors';

export function CartView() {
  const params = useSearchParams();
  const { cart, wish, subtotal, hydrated, setQty, removeLine, clearCart } = useShop();
  const [view, setView] = useState<View>(params.get('vue') === 'favoris' ? 'wishlist' : 'cart');
  const [delivery, setDelivery] = useState<Delivery>('standard');
  const [payment, setPayment] = useState(PAYMENTS[0]);
  const [order, setOrder] = useState<{ num: string; quartier: string } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => { if (params.get('vue') === 'favoris') setView('wishlist'); }, [params]);

  const go = (v: View) => {
    if (v === 'checkout' && !cart.length) v = 'cart';
    setView(v);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0 });
  };

  // Changement de vue : le contenu entre en cascade
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const delay = firstRender.current ? revealDelay() : 0;
    if (firstRender.current) gsap.from('.cart-tabs', { y: 20, autoAlpha: 0, delay });
    firstRender.current = false;
    gsap.from('.view > *', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.55, delay });
    if (view === 'confirm') {
      const path = root.current!.querySelector<SVGPathElement>('.check-path')!;
      const len = path.getTotalLength();
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, delay: 0.3, ease: 'power2.out' });
      gsap.fromTo('.check-circle', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.7, ease: 'back.out(1.7)' });
    }
  }, { dependencies: [view], scope: root, revertOnUpdate: false });

  const freeRatio = Math.min(1, subtotal / FREE_FROM);
  useGSAP(() => {
    gsap.to('.free-bar', { scaleX: freeRatio, duration: prefersReducedMotion() ? 0 : 0.8, ease: 'power3.out' });
  }, { dependencies: [freeRatio, view], scope: root });

  const removeAnimated = (index: number, el: HTMLElement | null) => {
    if (!el || prefersReducedMotion()) return removeLine(index);
    gsap.to(el, { x: 60, autoAlpha: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: 0.45, ease: 'power2.in', onComplete: () => removeLine(index) });
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setOrder({ num: `MS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`, quartier: String(data.get('quartier') || 'votre quartier') });
    clearCart();
    go('confirm');
  };

  const shippingStd = deliveryFee('standard', subtotal);
  const fee = deliveryFee(delivery, subtotal);
  const steps: [View, string][] = [['cart', '1. Votre panier'], ['checkout', '2. Livraison & paiement'], ['wishlist', 'Mes favoris']];

  return (
    <div ref={root} className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-14 min-h-[70vh]">
      <div className="cart-tabs flex flex-wrap gap-6 border-b border-hairline mb-10">
        {steps.map(([v, label]) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => go(v)}
            className={`pb-3 -mb-px border-b-2 text-label uppercase transition-colors ${view === v ? 'border-charcoal text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>
            {label}
          </button>
        ))}
      </div>

      {view === 'cart' && (
        <section className="view grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <h1 className="font-headline text-hero-sm text-ink mb-2">Votre panier</h1>
            {hydrated && cart.length === 0 ? (
              <div className="py-16 flex flex-col items-start gap-4">
                <p className="text-body-lg text-ink-muted">Votre panier est vide pour le moment.</p>
                <TLink href="/boutique" className={`${darkBtn} px-6 py-3`}>Découvrir la boutique</TLink>
              </div>
            ) : (
              <div className="divide-y divide-hairline border-b border-hairline">
                {cart.map((l, i) => {
                  const p = getProduct(l.id)!;
                  return (
                    <div key={`${l.id}-${l.size}`} className="cart-line flex gap-4 py-5 overflow-hidden">
                      <TLink href={`/produit/${p.id}`} className="relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 bg-cream rounded-sm overflow-hidden">
                        <Image src={img(p.img)} alt={p.name} fill sizes="96px" className="object-cover" />
                      </TLink>
                      <div className="flex-1 flex flex-col justify-between gap-2">
                        <div className="flex justify-between gap-3">
                          <div>
                            <TLink href={`/produit/${p.id}`} className="font-headline text-card-title text-ink hover:text-gold-dark">{p.name}</TLink>
                            <p className="font-mono text-micro uppercase text-ink-muted">{l.size} · {fcfa(l.price)}</p>
                          </div>
                          <button type="button" aria-label={`Retirer ${p.name}`} onClick={(e) => removeAnimated(i, e.currentTarget.closest('.cart-line'))} className="p-1 text-ink-muted hover:text-ink self-start"><X size={18} /></button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center border border-hairline rounded-sm">
                            <button type="button" aria-label="Diminuer" className="w-9 h-9 hover:bg-cream"
                              onClick={(e) => (l.qty > 1 ? setQty(i, l.qty - 1) : removeAnimated(i, e.currentTarget.closest('.cart-line')))}>−</button>
                            <span className="w-8 text-center font-mono text-body-md tabular-nums">{l.qty}</span>
                            <button type="button" aria-label="Augmenter" className="w-9 h-9 hover:bg-cream" onClick={() => setQty(i, l.qty + 1)}>+</button>
                          </div>
                          <span className="font-mono text-body-md font-semibold text-ink tabular-nums">{fcfa(l.price * l.qty)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {cart.length > 0 && (
            <aside className="lg:col-span-4 bg-surface border border-hairline rounded-sm p-6 flex flex-col gap-4 self-start lg:sticky lg:top-24">
              <h2 className="font-headline text-section text-ink">Récapitulatif</h2>
              <Row label="Sous-total" value={fcfa(subtotal)} />
              <Row label="Livraison Bamako" value={shippingStd ? fcfa(shippingStd) : 'Offerte'} />
              <div className="flex flex-col gap-2">
                <div className="h-1 bg-cream rounded-full overflow-hidden"><div className="free-bar h-full bg-gold origin-left scale-x-0" /></div>
                <p className="text-micro text-ink-muted">{shippingStd ? `Plus que ${fcfa(FREE_FROM - subtotal)} pour la livraison offerte à Bamako.` : 'Livraison standard offerte à Bamako.'}</p>
              </div>
              <div className="flex justify-between pt-4 border-t border-hairline">
                <span className="font-headline text-card-title">Total</span>
                <span className="font-mono text-card-title font-semibold tabular-nums">{fcfa(subtotal + shippingStd)}</span>
              </div>
              <button type="button" data-magnetic onClick={() => go('checkout')} className={`${darkBtn} h-12`}>Passer la commande</button>
              <p className="text-micro text-ink-muted text-center">Paiement à la livraison · Orange Money · Moov Money</p>
            </aside>
          )}
        </section>
      )}

      {view === 'checkout' && (
        <section className="view grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form onSubmit={submit} className="lg:col-span-7 flex flex-col gap-10">
            <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <legend className="font-headline text-section text-ink mb-4">1. Vos informations</legend>
              <Field label="Nom"><input name="nom" required autoComplete="family-name" className={input} /></Field>
              <Field label="Prénom"><input name="prenom" required autoComplete="given-name" className={input} /></Field>
              <Field label="Téléphone"><input name="tel" type="tel" required autoComplete="tel" placeholder="+223 …" className={input} /></Field>
              <Field label="E-mail (facultatif)"><input name="email" type="email" autoComplete="email" className={input} /></Field>
            </fieldset>
            <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <legend className="font-headline text-section text-ink mb-4">2. Adresse</legend>
              <Field label="Ville"><select name="ville" className={input}>{['Bamako', 'Sikasso', 'Ségou', 'Kayes', 'Mopti'].map((v) => <option key={v}>{v}</option>)}</select></Field>
              <Field label="Quartier"><input name="quartier" required placeholder="ACI 2000, Badalabougou…" className={input} /></Field>
              <Field label="Point de repère" className="sm:col-span-2"><input name="repere" placeholder="Près de…" className={input} /></Field>
            </fieldset>
            <fieldset className="flex flex-col gap-3">
              <legend className="font-headline text-section text-ink mb-4">3. Livraison</legend>
              {DELIVERIES.map((d) => (
                <Choice key={d.id} name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)}>
                  <strong className="block text-body-md">{d.title}</strong><span className="text-micro text-ink-muted">{d.note}</span>
                </Choice>
              ))}
            </fieldset>
            <fieldset className="flex flex-col gap-3">
              <legend className="font-headline text-section text-ink mb-4">4. Paiement</legend>
              {PAYMENTS.map((m) => (
                <Choice key={m} name="payment" checked={payment === m} onChange={() => setPayment(m)}><span className="text-body-md">{m}</span></Choice>
              ))}
            </fieldset>
            <button type="submit" data-magnetic className={`${darkBtn} h-14`}>Confirmer ma commande</button>
          </form>
          <aside className="lg:col-span-5 bg-surface border border-hairline rounded-sm p-6 flex flex-col gap-3 self-start lg:sticky lg:top-24">
            <h2 className="font-headline text-section text-ink">Votre commande</h2>
            <div className="divide-y divide-hairline">
              {cart.map((l) => {
                const p = getProduct(l.id)!;
                return (
                  <div key={`${l.id}-${l.size}`} className="flex items-center gap-3 py-2">
                    <span className="relative w-12 h-14 shrink-0 rounded-sm overflow-hidden"><Image src={img(p.img)} alt="" fill sizes="48px" className="object-cover" /></span>
                    <span className="flex-1 text-body-md text-ink">{p.name} <span className="text-ink-muted">× {l.qty}</span></span>
                    <span className="font-mono text-body-md tabular-nums">{fcfa(l.price * l.qty)}</span>
                  </div>
                );
              })}
            </div>
            <div className="pt-3 border-t border-hairline"><Row label="Livraison" value={fee ? fcfa(fee) : 'Offerte'} /></div>
            <div className="flex justify-between"><span className="font-headline text-card-title">Total à régler</span><span className="font-mono text-card-title font-semibold tabular-nums">{fcfa(subtotal + fee)}</span></div>
          </aside>
        </section>
      )}

      {view === 'confirm' && order && (
        <section className="view max-w-xl mx-auto text-center flex flex-col items-center gap-5 py-10">
          <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden>
            <circle className="check-circle" cx="48" cy="48" r="46" fill="#1C3A2E" />
            <path className="check-path" d="M28 50 L42 63 L69 34" fill="none" stroke="#C69C5D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-mono text-micro uppercase text-gold-dark">Commande n° {order.num}</span>
          <h2 className="font-headline text-hero-sm text-ink">Merci pour votre commande.</h2>
          <p className="text-body-lg text-ink-muted">Notre équipe prépare votre colis avec son écrin. Vous recevrez un appel de confirmation avant le passage du livreur à <strong className="text-ink">{order.quartier}</strong>.</p>
          <TLink href="/boutique" className={`${darkBtn} px-6 py-3`}>Retour à la boutique</TLink>
        </section>
      )}

      {view === 'wishlist' && (
        <section className="view">
          <h2 className="font-headline text-hero-sm text-ink mb-8">Mes favoris</h2>
          {hydrated && wish.length === 0 ? (
            <div className="py-10 flex flex-col items-start gap-4">
              <p className="text-body-lg text-ink-muted">Aucun favori pour l&apos;instant. Touchez le ♥ d&apos;un produit pour le garder ici.</p>
              <TLink href="/boutique" className={`${darkBtn} px-6 py-3`}>Parcourir la boutique</TLink>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {wish.map((id) => getProduct(id)).filter((p) => !!p).map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-body-md"><span className="text-ink-muted">{label}</span><span className="font-mono tabular-nums">{value}</span></div>;
}

function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return <label className={`flex flex-col gap-1 text-micro uppercase text-ink-muted ${className}`}>{label}{children}</label>;
}

function Choice({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label className={`flex items-center gap-3 p-4 border rounded-sm bg-surface cursor-pointer transition-colors ${checked ? 'border-gold' : 'border-hairline hover:border-ink-muted'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="accent-charcoal w-4 h-4" />
      <span className="flex-1">{children}</span>
    </label>
  );
}

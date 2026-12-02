'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { img, type Product } from '@/lib/products';
import { fcfa, rating, stars } from '@/lib/format';
import { useShop } from '@/lib/shop';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { TLink } from './Transition';

const badgeCls = {
  Bestseller: 'bg-charcoal text-gold',
  Nouveau: 'bg-forest text-surface',
  Promotion: 'bg-amber-brown text-surface',
} as const;

export function WishButton({ id, name, className = '' }: { id: string; name: string; className?: string }) {
  const { toggleWish, isWished } = useShop();
  const ref = useRef<HTMLButtonElement>(null);
  const on = isWished(id);
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={on}
      aria-label={on ? `Retirer ${name} des favoris` : `Ajouter ${name} aux favoris`}
      onClick={() => {
        const added = toggleWish(id);
        if (added && ref.current && !prefersReducedMotion()) {
          gsap.fromTo(ref.current, { scale: 0.6 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1.2,0.4)' });
        }
      }}
      className={`p-1.5 transition-colors ${on ? 'text-gold-dark' : 'text-ink-muted hover:text-gold-dark'} ${className}`}
    >
      <Heart size={18} strokeWidth={1.6} fill={on ? 'currentColor' : 'none'} aria-hidden />
    </button>
  );
}

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const { addToCart } = useShop();
  const media = useRef<HTMLDivElement>(null);
  const [added, setAdded] = useState(false);
  const href = `/produit/${p.id}`;

  return (
    <article data-flip-id={p.id} className="product-card group h-full flex flex-col justify-between bg-surface p-4 rounded-sm border border-hairline hover:border-gold transition-colors">
      <div className="flex flex-col gap-3">
        <TLink href={href} data-cursor="Voir" className="block">
          <div ref={media} className="relative aspect-[3/4] bg-cream overflow-hidden rounded-sm">
            <Image
              src={img(p.img)} alt={p.name} fill priority={priority}
              sizes="(min-width:1280px) 300px, (min-width:640px) 45vw, 90vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
            />
            {p.badge && (
              <span className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-micro uppercase rounded-sm ${badgeCls[p.badge]}`}>{p.badge}</span>
            )}
          </div>
        </TLink>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="font-mono text-micro uppercase text-gold-dark truncate">{p.line}</span>
            <TLink href={href} className="font-headline text-card-title text-ink hover:text-gold-dark">{p.name}</TLink>
          </div>
          <WishButton id={p.id} name={p.name} />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-micro text-gold-dark" aria-hidden>{stars(p.rating)}</span>
          <span className="text-micro text-ink-muted tabular-nums">{rating(p.rating)} ({p.reviews})</span>
        </div>
      </div>
      <div className="pt-3 mt-3 border-t border-hairline flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-mono text-body-md font-semibold text-ink tabular-nums whitespace-nowrap">{fcfa(p.price)}</span>
          {p.old && <span className="font-mono text-micro text-ink-muted line-through tabular-nums">{fcfa(p.old)}</span>}
        </div>
        <button
          type="button"
          onClick={() => {
            addToCart(p.id, { fromImg: media.current });
            setAdded(true);
            setTimeout(() => setAdded(false), 1300);
          }}
          className="px-3.5 py-2 rounded-sm bg-charcoal hover:bg-gold hover:text-charcoal text-surface text-micro uppercase transition-colors"
        >
          {added ? 'Ajouté ✓' : 'Ajouter'}
        </button>
      </div>
    </article>
  );
}

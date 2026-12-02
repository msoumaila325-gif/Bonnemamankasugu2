'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { getProduct, img } from './products';
import { gsap, prefersReducedMotion } from './gsap';

export interface CartLine { id: string; size: string; price: number; qty: number }
export interface ToastMsg { key: number; text: string; image?: string }

interface AddOptions { size?: string; price?: number; qty?: number; fromImg?: HTMLElement | null }

interface ShopContext {
  hydrated: boolean;
  cart: CartLine[];
  wish: string[];
  cartCount: number;
  subtotal: number;
  toast: ToastMsg | null;
  addToCart: (id: string, opts?: AddOptions) => void;
  setQty: (index: number, qty: number) => void;
  removeLine: (index: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => boolean;
  isWished: (id: string) => boolean;
}

const Ctx = createContext<ShopContext | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** L'image du produit s'envole jusqu'à l'icône du panier. */
function flyToCart(from: HTMLElement | null | undefined, done: () => void) {
  const target = document.getElementById('cart-icon');
  const source = from instanceof HTMLImageElement ? from : from?.querySelector('img');
  if (!source || !target || prefersReducedMotion()) return done();
  const a = source.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const clone = document.createElement('img');
  clone.src = source.currentSrc || source.src;
  clone.className = 'fly-img';
  Object.assign(clone.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.appendChild(clone);
  gsap.timeline({ onComplete: () => { clone.remove(); done(); } })
    .to(clone, { duration: 0.9, ease: 'power2.in', x: b.left + b.width / 2 - (a.left + a.width / 2), scale: Math.max(0.06, 24 / a.width), opacity: 0.4, rotation: 25, borderRadius: '50%' }, 0)
    .to(clone, { duration: 0.9, ease: 'back.in(1.6)', y: b.top + b.height / 2 - (a.top + a.height / 2) }, 0);
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const toastKey = useRef(0);

  // Lecture du stockage local après le montage (évite les écarts serveur/client)
  useEffect(() => {
    setCart(load<CartLine[]>('ms_cart', []).filter((l) => getProduct(l.id)));
    setWish(load<string[]>('ms_wish', []).filter((id) => getProduct(id)));
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem('ms_cart', JSON.stringify(cart)); }, [cart, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem('ms_wish', JSON.stringify(wish)); }, [wish, hydrated]);

  const addToCart = useCallback((id: string, opts: AddOptions = {}) => {
    const p = getProduct(id);
    if (!p) return;
    const size = opts.size ?? p.size;
    const price = opts.price ?? p.price;
    const qty = opts.qty ?? 1;
    flyToCart(opts.fromImg, () => {
      setCart((c) => {
        const i = c.findIndex((l) => l.id === id && l.size === size);
        if (i < 0) return [...c, { id, size, price, qty }];
        return c.map((l, j) => (j === i ? { ...l, qty: l.qty + qty } : l));
      });
      setToast({ key: ++toastKey.current, text: `${p.name} ajouté au panier`, image: img(p.img) });
      if (!prefersReducedMotion()) gsap.fromTo('#cart-link', { scale: 1.15 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' });
    });
  }, []);

  const setQty = useCallback((index: number, qty: number) => {
    setCart((c) => c.map((l, i) => (i === index ? { ...l, qty: Math.max(1, qty) } : l)));
  }, []);
  const removeLine = useCallback((index: number) => setCart((c) => c.filter((_, i) => i !== index)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback((id: string) => {
    const added = !wish.includes(id);
    setWish((w) => (added ? [...w.filter((x) => x !== id), id] : w.filter((x) => x !== id)));
    return added;
  }, [wish]);

  const value = useMemo<ShopContext>(() => ({
    hydrated, cart, wish, toast,
    cartCount: cart.reduce((s, l) => s + l.qty, 0),
    subtotal: cart.reduce((s, l) => s + l.qty * l.price, 0),
    addToCart, setQty, removeLine, clearCart, toggleWish,
    isWished: (id: string) => wish.includes(id),
  }), [hydrated, cart, wish, toast, addToCart, setQty, removeLine, clearCart, toggleWish]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useShop doit être utilisé dans <ShopProvider>');
  return ctx;
}

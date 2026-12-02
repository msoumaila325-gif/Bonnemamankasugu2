# Bonnemamankasugu — boutique en ligne

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText, Flip) · Lenis

## Lancer le site

```bash
npm install
npm run dev      # développement : http://localhost:3000
npm run build    # version de production
npm run start    # sert la version de production
```

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Produits, prix, catégories | `src/lib/products.ts` |
| Photos | `public/img/` |
| Couleurs et tailles de texte | `src/app/globals.css` (bloc `@theme`) |
| Menu | `src/components/Header.tsx` |
| Pied de page, contact | `src/components/Footer.tsx` |
| Numéro WhatsApp | `src/components/Chrome.tsx` (`WHATSAPP_URL`) |
| Panier, favoris | `src/lib/shop.tsx` |

## Animations

- `src/components/Transition.tsx` — rideau entre les pages + intro de marque
- `src/components/SmoothScroll.tsx` — défilement doux (Lenis)
- `src/components/Reveal.tsx` — animations au défilement par attributs (`data-split`, `data-fade`, `data-clip`, `data-parallax`, `data-count`…)
- `src/components/home/` — héros (fumée) et rituel horizontal
- Toutes les animations sont désactivées si l'appareil demande moins de mouvements.

## À faire avant la mise en ligne

- La commande et la newsletter ne sont envoyées nulle part (simulation).
- Le numéro WhatsApp, l'e-mail et les avis clients sont des exemples.

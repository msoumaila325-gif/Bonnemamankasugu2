import Image from 'next/image';
import { Headset, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { PRODUCTS, img } from '@/lib/products';
import { Reveal } from '@/components/Reveal';
import { TLink } from '@/components/Transition';
import { ProductCard } from '@/components/ProductCard';
import { Marquee } from '@/components/Marquee';
import { Newsletter } from '@/components/Newsletter';
import { Hero } from '@/components/home/Hero';
import { Ritual } from '@/components/home/Ritual';

const CATEGORY_CARDS = [
  { cat: 'parfums', label: 'Parfums', img: 'parfum-oud-ambre.jpg' },
  { cat: 'oud', label: 'Oud & Musc', img: 'copeaux-oud.jpg' },
  { cat: 'encens', label: 'Encens & Bakhoor', img: 'oliban-hojari.jpg' },
  { cat: 'thiouraye', label: 'Thiouraye', img: 'thiouraye-safran.jpg' },
  { cat: 'maison', label: 'Maison & Soins', img: 'diffuseur-rose.jpg' },
  { cat: 'coffrets', label: 'Coffrets', img: 'coffret-prestige.jpg' },
];

const ADVANTAGES = [
  { Icon: Truck, title: 'Livraison rapide', text: 'À Bamako sous 24h, expédition dans tout le Mali.' },
  { Icon: ShieldCheck, title: 'Produits sélectionnés', text: 'Fragrances authentiques et résines pures, choisies une à une.' },
  { Icon: Wallet, title: 'Paiement flexible', text: 'À la livraison, Orange Money ou Moov Money.' },
  { Icon: Headset, title: 'Conseil personnalisé', text: 'Une équipe à Bamako pour vous guider selon vos goûts.' },
];

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-micro uppercase text-gold-dark" data-fade>{eyebrow}</span>
        <h2 className="font-headline text-section lg:text-section-lg text-ink" data-split>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function HomePage() {
  const bestsellers = PRODUCTS.filter((p) => p.badge === 'Bestseller').slice(0, 4);
  const news = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <Reveal as="main">
      <Hero />

      <Marquee
        items={['Oud', 'Musc blanc', 'Thiouraye', 'Bakhoor', 'Oliban', 'Ambre', 'Safran']}
        className="bg-gold text-charcoal py-4 border-y border-gold-dark/30"
        itemClassName="font-headline italic text-[28px] lg:text-[36px]"
      />

      {/* Catégories */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <SectionHead eyebrow="Collections" title="Explorez nos univers">
          <TLink href="/boutique" className="text-label uppercase text-ink hover:text-gold-dark underline underline-offset-4" data-fade>Voir toute la boutique</TLink>
        </SectionHead>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {CATEGORY_CARDS.map((c) => (
            <TLink key={c.cat} href={`/boutique?cat=${c.cat}`} data-cursor="Explorer" className="cat-card group flex flex-col gap-3">
              <div className="relative aspect-[3/4] bg-cream overflow-hidden rounded-sm">
                <Image src={img(c.img)} alt={c.label} fill sizes="(min-width:1024px) 16vw, 45vw" className="object-cover group-hover:scale-110 transition-transform duration-[900ms]" />
              </div>
              <span className="font-headline text-card-title text-ink group-hover:text-gold-dark transition-colors">{c.label}</span>
            </TLink>
          ))}
        </div>
      </section>

      {/* Incontournables */}
      <section className="bg-cream py-20 lg:py-28 border-y border-hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <SectionHead eyebrow="Plébiscités à Bamako" title="Nos incontournables">
            <TLink href="/boutique" className="text-label uppercase text-ink hover:text-gold-dark" data-fade>Explorer le catalogue →</TLink>
          </SectionHead>
          <div data-cards className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {bestsellers.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* Orient */}
      <section className="bg-charcoal text-surface py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] max-h-[620px] w-full overflow-hidden rounded-sm" data-clip>
            <Image src={img('rituel-encensoir.jpg')} alt="Main tenant un brûleur d'encens doré" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <span className="font-mono text-micro uppercase text-gold" data-fade>Trésors d&apos;Orient &amp; d&apos;Afrique</span>
            <h2 className="font-headline text-section lg:text-hero-lg text-balance" data-split>La noblesse du oud, du musc et du bakhoor.</h2>
            <p className="text-body-lg text-offwhite/80 text-pretty max-w-xl" data-fade>
              Des huiles concentrées sans alcool aux copeaux de bois d&apos;agar imbibés de miel et d&apos;ambre, chaque création prolonge l&apos;art ancestral de parfumer la peau, les tissus et la maison.
            </p>
            <div className="grid grid-cols-3 gap-6 w-full max-w-lg py-4 border-y border-charcoal-soft" data-stagger>
              <div><p className="font-headline text-section text-gold tabular-nums"><span data-count={PRODUCTS.length}>{PRODUCTS.length}</span></p><p className="font-mono text-micro uppercase text-offwhite/60">Créations</p></div>
              <div><p className="font-headline text-section text-gold tabular-nums"><span data-count="24">24</span>h</p><p className="font-mono text-micro uppercase text-offwhite/60">Livraison</p></div>
              <div><p className="font-headline text-section text-gold tabular-nums">+<span data-count="2000">2 000</span></p><p className="font-mono text-micro uppercase text-offwhite/60">Clients</p></div>
            </div>
            <TLink href="/boutique?cat=oud" data-magnetic className="inline-flex items-center px-7 py-4 rounded-sm bg-gold hover:bg-offwhite text-charcoal text-label uppercase transition-colors">
              Découvrir la collection orientale
            </TLink>
          </div>
        </div>
      </section>

      <Ritual />

      {/* Nouveautés */}
      <section id="nouveautes" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <SectionHead eyebrow="Derniers arrivages" title="Nouveautés de saison">
          <TLink href="/boutique?sort=new" data-magnetic className="self-start md:self-auto px-5 py-2.5 rounded-sm border border-charcoal text-ink hover:bg-charcoal hover:text-surface text-micro uppercase transition-colors">Voir toutes les nouveautés</TLink>
        </SectionHead>
        <div data-cards className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {news.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* Promo */}
      <section className="bg-forest text-surface py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-micro uppercase text-gold" data-fade>Livraison express à Bamako · Éditions privées</span>
            <h2 className="font-headline text-section lg:text-section-lg" data-split>Des fragrances qui racontent votre histoire.</h2>
            <p className="text-body-md text-offwhite/80" data-fade>Livraison le jour même dans tous les quartiers de Bamako, paiement à la réception ou par mobile money.</p>
          </div>
          <TLink href="/boutique" data-magnetic className="shrink-0 px-7 py-4 rounded-sm bg-gold hover:bg-offwhite text-charcoal text-label uppercase transition-colors">Commander maintenant</TLink>
        </div>
      </section>

      {/* Coffrets */}
      <section className="bg-cream py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:order-2 relative aspect-[4/5] max-h-[600px] overflow-hidden rounded-sm">
            <div className="absolute inset-x-0 -top-[12%] h-[124%]" data-parallax="8">
              <Image src={img('coffret-prestige.jpg')} alt="Coffret cadeau parfum et bakhoor" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-1 lg:order-1 flex flex-col items-start gap-6">
            <span className="font-mono text-micro uppercase text-gold-dark" data-fade>Écrins sur mesure</span>
            <h2 className="font-headline text-section lg:text-hero-lg text-ink text-balance" data-split>Le cadeau qui ne s&apos;oublie pas.</h2>
            <p className="text-body-lg text-ink-muted text-pretty max-w-lg" data-fade>
              Associez un parfum, un bakhoor artisanal et un brûleur en laiton dans nos coffrets prêts à offrir — pour les mariages, baptêmes, fêtes et attentions précieuses.
            </p>
            <TLink href="/boutique?cat=coffrets" data-magnetic className="px-7 py-4 rounded-sm bg-charcoal hover:bg-charcoal-soft text-surface text-label uppercase transition-colors">Découvrir les coffrets</TLink>
          </div>
        </div>
      </section>

      <Marquee
        reverse
        items={['Livraison 24h Bamako', 'Paiement à la livraison', 'Orange Money', 'Moov Money', 'Écrins offerts', 'Conseils WhatsApp']}
        className="bg-charcoal text-offwhite/80 py-5"
        itemClassName="font-mono text-micro uppercase tracking-[0.3em]"
      />

      {/* Avantages */}
      <section className="bg-surface py-16 border-b border-hairline">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10" data-stagger>
          {ADVANTAGES.map(({ Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-2">
              <Icon size={30} strokeWidth={1.4} className="text-gold-dark" />
              <h3 className="font-headline text-card-title text-ink">{title}</h3>
              <p className="text-body-md text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-offwhite py-20">
        <div className="max-w-xl mx-auto px-6 text-center flex flex-col gap-4">
          <span className="font-mono text-micro uppercase text-gold-dark" data-fade>Cercle privé</span>
          <h2 className="font-headline text-section lg:text-section-lg text-ink" data-split>Entrez dans notre univers</h2>
          <p className="text-body-md text-ink-muted" data-fade>Recevez nos nouveautés, collections privées et offres exclusives.</p>
          <Newsletter />
        </div>
      </section>
    </Reveal>
  );
}

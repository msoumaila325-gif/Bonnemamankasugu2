import type { Metadata } from 'next';
import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { FaqItem } from '@/components/Faq';
import { WHATSAPP_URL } from '@/components/Chrome';

export const metadata: Metadata = { title: 'La Maison & FAQ' };

const VALUES = [
  { title: 'Sélection exigeante', text: "Nous testons chaque matière sur la peau et au brûleur, sous le climat de Bamako, avant de l'ajouter au catalogue." },
  { title: 'Savoir-faire local', text: 'Nos thiourayes sont préparés selon les recettes transmises de mère en fille, avec des matières choisies au marché.' },
  { title: 'Conseil sur mesure', text: "En boutique à l'ACI 2000 ou sur WhatsApp, nous vous aidons à trouver votre signature." },
];

const FAQ = [
  ['Livrez-vous partout au Mali ?', 'Oui. Nous livrons le jour même dans tous les quartiers de Bamako et expédions sous 48 à 72h vers Sikasso, Ségou, Kayes, Mopti et Koutiala.'],
  ['Combien coûte la livraison ?', "La livraison standard à Bamako est offerte dès 40 000 FCFA d'achat (sinon 1 500 FCFA). L'option express en 3 heures coûte 2 500 FCFA."],
  ['Comment choisir mon parfum ?', 'Utilisez les filtres par famille olfactive (Boisé, Oriental, Floral, Musqué…) dans la boutique, ou écrivez-nous sur WhatsApp pour une recommandation sur mesure.'],
  ['Comment utiliser le thiouraye ?', 'Déposez une petite pincée sur un charbon bien chaud dans votre brûleur. Laissez la fumée parfumer la pièce, puis passez vos vêtements et pagnes au-dessus pour les imprégner.'],
  ['Quels moyens de paiement acceptez-vous ?', 'Espèces à la livraison, Orange Money ou Moov Money.'],
  ['Puis-je retourner un produit ?', "Tout produit non ouvert, dans son emballage d'origine scellé, peut être échangé ou remboursé sous 7 jours à Bamako."],
  ['Parfum, eau de parfum, eau de toilette : quelle différence ?', "L'extrait (20–30 %) offre la plus longue tenue, l'eau de parfum (15–20 %) équilibre projection et élégance, l'eau de toilette (8–12 %) privilégie la fraîcheur."],
];

export default function MaisonPage() {
  return (
    <Reveal as="main">
      <section className="bg-charcoal text-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-mono text-micro uppercase text-gold" data-intro>La Maison · Bamako, Mali</span>
            <h1 className="font-headline text-hero-sm lg:text-hero-lg text-balance" data-intro>Une maison de parfumerie pensée pour l&apos;Afrique de l&apos;Ouest.</h1>
            <p className="text-body-lg text-offwhite/80 text-pretty" data-intro>Née à Bamako d&apos;une passion pour les sillages profonds, Bonnemamankasugu réunit la précision de la parfumerie contemporaine et la richesse des rituels d&apos;encens, de oud, de thiouraye et de bakhoor.</p>
            <p className="text-body-lg text-offwhite/80 text-pretty" data-intro>Chaque flacon, chaque résine et chaque pot est sélectionné pour sa tenue et son authenticité, afin d&apos;offrir une expérience olfactive à la hauteur des plus grandes maisons.</p>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/5] max-h-[600px] w-full overflow-hidden rounded-sm" data-clip>
            <Image src="/img/boutique-thiouraye.jpg" alt="Sélection de thiouraye, parfums et fleurs dans la boutique" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid grid-cols-1 md:grid-cols-3 gap-10" data-stagger>
        {VALUES.map((v, i) => (
          <div key={v.title} className="flex flex-col gap-3">
            <span className="font-headline italic text-[56px] leading-none text-gold">0{i + 1}</span>
            <h3 className="font-headline text-card-title">{v.title}</h3>
            <p className="text-body-md text-ink-muted">{v.text}</p>
          </div>
        ))}
      </section>

      <section id="faq" className="bg-cream border-y border-hairline py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <span className="font-mono text-micro uppercase text-gold-dark" data-fade>Questions fréquentes</span>
          <h2 className="font-headline text-section lg:text-section-lg text-ink mb-10" data-split>Tout savoir avant de commander</h2>
          <div className="divide-y divide-hairline border-y border-hairline" data-stagger>
            {FAQ.map(([q, a]) => <FaqItem key={q} q={q}>{a}</FaqItem>)}
          </div>
        </div>
      </section>

      <section className="bg-forest text-surface py-16">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-headline text-section text-balance" data-split>Une question ? Nos conseillers vous répondent.</h2>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-magnetic className="shrink-0 px-7 py-4 rounded-sm bg-gold hover:bg-offwhite text-charcoal text-label uppercase transition-colors">Écrire sur WhatsApp</a>
        </div>
      </section>
    </Reveal>
  );
}

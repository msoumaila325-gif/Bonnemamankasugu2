import { TLink } from '@/components/Transition';

export default function NotFound() {
  return (
    <main className="min-h-[60vh] max-w-3xl mx-auto px-6 py-24 flex flex-col items-start gap-5">
      <span className="font-mono text-micro uppercase text-gold-dark">Erreur 404</span>
      <h1 className="font-headline text-hero-sm lg:text-hero-lg text-ink">Ce sillage s&apos;est évaporé.</h1>
      <p className="text-body-lg text-ink-muted">La page que vous cherchez n&apos;existe pas ou plus.</p>
      <TLink href="/boutique" className="px-6 py-3 rounded-sm bg-charcoal hover:bg-gold hover:text-charcoal text-surface text-label uppercase transition-colors">Retour à la boutique</TLink>
    </main>
  );
}

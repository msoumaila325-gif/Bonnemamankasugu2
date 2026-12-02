import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ShopView } from '@/components/ShopView';

export const metadata: Metadata = {
  title: 'La Boutique',
  description: 'Parfums, oud, musc, thiouraye, bakhoor et encens livrés à Bamako.',
};

export default function BoutiquePage() {
  return (
    <main>
      <Suspense>
        <ShopView />
      </Suspense>
    </main>
  );
}

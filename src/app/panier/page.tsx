import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CartView } from '@/components/CartView';

export const metadata: Metadata = { title: 'Panier' };

export default function PanierPage() {
  return (
    <main>
      <Suspense>
        <CartView />
      </Suspense>
    </main>
  );
}

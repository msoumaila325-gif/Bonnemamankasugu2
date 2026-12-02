import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Spline_Sans_Mono } from 'next/font/google';
import { ShopProvider } from '@/lib/shop';
import { TransitionProvider } from '@/components/Transition';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Cursor, Toast, WhatsAppWidget } from '@/components/Chrome';
import './globals.css';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-cormorant' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-jakarta' });
const spline = Spline_Sans_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-spline' });

export const metadata: Metadata = {
  title: { default: 'Bonnemamankasugu — Parfums, Oud, Thiouraye & Encens à Bamako', template: '%s — Bonnemamankasugu' },
  description: "Parfums, oud, musc, thiouraye, bakhoor et encens d'exception, livrés à Bamako en 24h.",
};

export const viewport: Viewport = { themeColor: '#141210' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jakarta.variable} ${spline.variable}`}>
      <body>
        <noscript><style>{'#curtain{display:none}'}</style></noscript>
        <ShopProvider>
          <TransitionProvider>
            <SmoothScroll />
            <Header />
            {children}
            <Footer />
            <WhatsAppWidget />
            <Toast />
            <Cursor />
          </TransitionProvider>
        </ShopProvider>
      </body>
    </html>
  );
}

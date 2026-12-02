import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct, img } from '@/lib/products';
import { ProductView } from '@/components/ProductView';

type Props = { params: Promise<{ id: string }> };

/** Une page statique par produit, générée au build. */
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  return { title: p.name, description: p.desc, openGraph: { images: [img(p.img)] } };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  if (!getProduct(id)) notFound();
  return (
    <main>
      <ProductView key={id} id={id} />
    </main>
  );
}

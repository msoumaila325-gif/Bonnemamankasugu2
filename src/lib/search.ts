import { CATEGORIES, PRODUCTS, type Product } from './products';
import { normalize } from './format';

export function searchProducts(query: string, list: Product[] = PRODUCTS): Product[] {
  const q = normalize(query.trim());
  if (!q) return list;
  return list.filter((p) =>
    normalize([p.name, p.line, CATEGORIES[p.cat], p.family, p.notes.join(' ')].join(' ')).includes(q),
  );
}

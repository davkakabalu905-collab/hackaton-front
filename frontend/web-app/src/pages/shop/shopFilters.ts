import type { Product } from '../../types/api';

export type SortKey = 'default' | 'price_asc' | 'price_desc' | 'name_asc';

export interface ShopFilterInput {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
  sort: SortKey;
}

/**
 * Application locale des filtres et du tri sur les produits DÉJÀ renvoyés par l'API.
 * Le contrat V3 n'expose que `search` et `category` côté serveur : le tri et le
 * budget s'appliquent donc à la page reçue, sans inventer de paramètre d'API.
 * Aucun prix, stock ou score n'est recalculé : seules les valeurs affichées sont triées.
 */
export function applyShopFilters(products: Product[], input: ShopFilterInput): Product[] {
  const term = input.search.trim().toLowerCase();
  const min = input.minPrice === '' ? null : Number(input.minPrice);
  const max = input.maxPrice === '' ? null : Number(input.maxPrice);

  let result = products.filter((product) => {
    if (input.category && product.category !== input.category) return false;
    if (input.inStockOnly && !product.availability.in_stock) return false;
    if (term) {
      const haystack = [product.name, product.brand ?? '', product.description ?? '', ...product.ingredients.map((i) => i.name)]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    if (min !== null || max !== null) {
      const amount = Number(product.price.amount);
      if (!Number.isFinite(amount)) return false;
      if (min !== null && Number.isFinite(min) && amount < min) return false;
      if (max !== null && Number.isFinite(max) && amount > max) return false;
    }
    return true;
  });

  if (input.sort === 'price_asc') {
    result = [...result].sort((a, b) => Number(a.price.amount) - Number(b.price.amount));
  } else if (input.sort === 'price_desc') {
    result = [...result].sort((a, b) => Number(b.price.amount) - Number(a.price.amount));
  } else if (input.sort === 'name_asc') {
    result = [...result].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  }

  return result;
}

export function hasActiveFilters(input: ShopFilterInput): boolean {
  return Boolean(
    input.search.trim() || input.category || input.minPrice || input.maxPrice || input.inStockOnly || input.sort !== 'default',
  );
}

import { describe, expect, it } from 'vitest';
import { applyShopFilters, hasActiveFilters, type ShopFilterInput } from './shopFilters';
import type { Product } from '../../types/api';

const product = (over: Partial<Product> & Pick<Product, 'id' | 'name'>): Product => ({
  id: over.id,
  name: over.name,
  brand: null,
  category: over.category ?? 'hair_care',
  description: null,
  ingredients: [],
  intended_use: [],
  evidence: [],
  warnings: [],
  price: over.price ?? { amount: '10.00', currency: 'EUR' },
  availability: over.availability ?? { in_stock: true, quantity: 5 },
  updated_at: '2026-12-10T10:00:00Z',
});

const CATALOG: Product[] = [
  product({ id: '1', name: 'Beurre de Karité', price: { amount: '24.90', currency: 'EUR' }, category: 'oils_butters' }),
  product({ id: '2', name: 'Savon Noir', price: { amount: '9.90', currency: 'EUR' }, category: 'natural_cosmetics' }),
  product({ id: '3', name: 'Huile de Coco', price: { amount: '12.90', currency: 'EUR' }, category: 'oils_butters', availability: { in_stock: false, quantity: 0 } }),
  product({ id: '4', name: 'Crème Hydratante', price: { amount: '19.90', currency: 'EUR' }, category: 'skin_care' }),
];

const base: ShopFilterInput = {
  search: '',
  category: '',
  minPrice: '',
  maxPrice: '',
  inStockOnly: false,
  sort: 'default',
};

describe('applyShopFilters', () => {
  it('renvoie tout le catalogue sans filtre', () => {
    expect(applyShopFilters(CATALOG, base)).toHaveLength(4);
  });

  it('filtre par catégorie', () => {
    const result = applyShopFilters(CATALOG, { ...base, category: 'oils_butters' });
    expect(result.map((p) => p.id)).toEqual(['1', '3']);
  });

  it('filtre par prix minimum et maximum', () => {
    expect(applyShopFilters(CATALOG, { ...base, minPrice: '12', maxPrice: '20' }).map((p) => p.id)).toEqual(['3', '4']);
    expect(applyShopFilters(CATALOG, { ...base, maxPrice: '12' }).map((p) => p.id)).toEqual(['2']);
  });

  it('filtre les produits indisponibles', () => {
    expect(applyShopFilters(CATALOG, { ...base, inStockOnly: true }).map((p) => p.id)).not.toContain('3');
  });

  it('trie par prix croissant puis décroissant', () => {
    expect(applyShopFilters(CATALOG, { ...base, sort: 'price_asc' }).map((p) => p.id)).toEqual(['2', '3', '4', '1']);
    expect(applyShopFilters(CATALOG, { ...base, sort: 'price_desc' }).map((p) => p.id)).toEqual(['1', '4', '3', '2']);
  });

  it('détecte les filtres actifs', () => {
    expect(hasActiveFilters(base)).toBe(false);
    expect(hasActiveFilters({ ...base, category: 'hair_care' })).toBe(true);
    expect(hasActiveFilters({ ...base, sort: 'price_asc' })).toBe(true);
  });
});

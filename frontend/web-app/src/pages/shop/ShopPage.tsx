import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { ProductCard } from '../../components/ProductCard';
import { Pagination } from '../../components/Pagination';
import { LoadingState, EmptyState, ErrorState } from '../../components/States';
import { Drawer } from '../../components/Drawer';
import { Button } from '../../components/Button';
import { useAsync } from '../../hooks/useAsync';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { productsService } from '../../services/products';
import { useCart } from '../../features/orders/CartContext';
import { useToast } from '../../components/Toast';
import { CATEGORY_OPTIONS } from '../../app/constants';
import { ShopToolbar, type ShopFilterState } from './ShopToolbar';
import { applyShopFilters, hasActiveFilters } from './shopFilters';

const LIMIT = 12;

const INITIAL: ShopFilterState = {
  search: '',
  category: '',
  minPrice: '',
  maxPrice: '',
  inStockOnly: false,
  sort: 'default',
};

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<ShopFilterState>({
    ...INITIAL,
    search: params.get('q') ?? '',
    category: params.get('category') ?? '',
  });
  const [offset, setOffset] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const debouncedSearch = useDebouncedValue(filters.search, 320);
  const { add } = useCart();
  const { push } = useToast();

  useEffect(() => {
    const next = new URLSearchParams();
    if (filters.category) next.set('category', filters.category);
    if (debouncedSearch.trim()) next.set('q', debouncedSearch.trim());
    setParams(next, { replace: true });
    setOffset(0);
  }, [filters.category, debouncedSearch, setParams]);

  const { status, data, error, reload } = useAsync(
    (signal) =>
      productsService.list({
        search: debouncedSearch.trim() || undefined,
        category: filters.category || undefined,
        limit: LIMIT,
        offset,
      }),
    [debouncedSearch, filters.category, offset],
  );

  const visible = useMemo(() => (data ? applyShopFilters(data.items, filters) : []), [data, filters]);

  const patch = (change: Partial<ShopFilterState>) => setFilters((current) => ({ ...current, ...change }));
  const reset = () => setFilters(INITIAL);

  const toolbar = (
    <ShopToolbar
      state={filters}
      onChange={patch}
      onReset={reset}
      categories={CATEGORY_OPTIONS}
      resultCount={visible.length}
      showStockFilter
    />
  );

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Boutique"
        title="Catalogue du salon"
        description="Filtrez, recherchez et triez le catalogue. Les prix et disponibilités affichés proviennent du backend."
        breadcrumb={[{ label: 'Accueil', to: '/' }, { label: 'Boutique' }]}
        actions={
          hasActiveFilters(filters) ? (
            <Button variant="secondary" size="sm" onClick={reset}>
              Effacer les filtres
            </Button>
          ) : undefined
        }
      />

      {/* Toolbar desktop / tablette — sticky, sans masquer le contenu */}
      <div className="sticky top-14 z-30 -mx-4 mb-4 hidden border-b border-sable/70 bg-ivoire/95 px-4 py-2.5 backdrop-blur sm:top-16 sm:block">
        {toolbar}
      </div>

      {/* Toolbar mobile : recherche visible + filtres en panneau coulissant */}
      <div className="mb-3 flex gap-2 sm:hidden">
        <div className="min-w-0 flex-1">
          <label htmlFor="shop-mobile-search" className="sr-only">
            Rechercher un produit
          </label>
          <input
            id="shop-mobile-search"
            type="search"
            value={filters.search}
            onChange={(event) => patch({ search: event.target.value })}
            placeholder="Rechercher un produit…"
            className="field"
          />
        </div>
        <Button variant="secondary" size="sm" onClick={() => setDrawerOpen(true)}>
          Filtres
        </Button>
      </div>

      <Drawer
        open={drawerOpen}
        title="Filtres et tri"
        onClose={() => setDrawerOpen(false)}
        footer={
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="flex-1" onClick={reset}>
              Réinitialiser
            </Button>
            <Button size="sm" className="flex-1" onClick={() => setDrawerOpen(false)}>
              Voir {visible.length} produit{visible.length > 1 ? 's' : ''}
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          {toolbar}
        </div>
      </Drawer>

      {status === 'loading' && <LoadingState label="Chargement du catalogue…" rows={4} />}
      {status === 'error' && <ErrorState message={error ?? 'Erreur inconnue'} onRetry={reload} />}
      {status === 'success' && visible.length === 0 && (
        <EmptyState
          title="Aucun produit ne correspond"
          description="Ajustez la recherche, la catégorie ou le budget pour élargir les résultats."
          action={
            <Button variant="secondary" size="sm" onClick={reset}>
              Réinitialiser les filtres
            </Button>
          }
        />
      )}
      {status === 'success' && visible.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={(p) => {
                  add({ productId: p.id, name: p.name, unitPriceLabel: p.price.amount }, 1);
                  push(`${p.name} ajouté au panier.`, 'success');
                }}
              />
            ))}
          </div>
          {data && <Pagination total={data.total} limit={data.limit} offset={data.offset} onChange={setOffset} />}
        </>
      )}
    </div>
  );
}

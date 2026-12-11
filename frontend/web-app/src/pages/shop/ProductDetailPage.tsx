import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState } from '../../components/States';
import { ProductTwinPanel } from '../../features/product-twin/ProductTwinPanel';
import { useAsync } from '../../hooks/useAsync';
import { productsService } from '../../services/products';
import { useCart } from '../../features/orders/CartContext';
import { useToast } from '../../components/Toast';
import { formatDate, formatMoney, productImage } from '../../app/media';
import { CATEGORY_LABELS, DISCLAIMER, humanize } from '../../app/constants';

export function ProductDetailPage() {
  const { id = '' } = useParams();
  const { status, data, error, reload } = useAsync((signal) => productsService.get(id), [id]);
  const { add } = useCart();
  const { push } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (status === 'loading') {
    return (
      <div className="container-page">
        <LoadingState label="Chargement de la fiche produit…" rows={4} />
      </div>
    );
  }

  if (status === 'error' || !data) {
    return (
      <div className="container-page">
        <ErrorState message={error ?? 'Produit introuvable.'} onRetry={reload} />
      </div>
    );
  }

  const product = data;
  const inStock = product.availability.in_stock;

  return (
    <div className="container-page">
      <PageHeader
        title={product.name}
        eyebrow={CATEGORY_LABELS[product.category] ?? product.category}
        description={product.brand ?? undefined}
        breadcrumb={[
          { label: 'Accueil', to: '/' },
          { label: 'Boutique', to: '/shop' },
          { label: product.name },
        ]}
      />

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <img
            src={productImage(product.name, product.category)}
            alt={product.name}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
          />
          <div className="mt-3 card">
            <h2 className="text-[17px]">Description</h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-charbon/75">
              {product.description ?? 'Description non renseignée par le catalogue.'}
            </p>
            {product.intended_use.length > 0 && (
              <p className="mt-2 text-[13px] text-charbon/70">
                <span className="font-semibold text-vert">Usage prévu :</span>{' '}
                {product.intended_use.map((use) => humanize(use)).join(' · ')}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone={inStock ? 'green' : 'muted'}>{inStock ? 'Disponible' : 'Indisponible'}</Badge>
              {typeof product.availability.quantity === 'number' && (
                <Badge tone="neutral">Quantité serveur : {product.availability.quantity}</Badge>
              )}
              <span className="text-[11.5px] text-charbon/50">Actualisé le {formatDate(product.updated_at)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="card">
            <p className="font-display text-[26px] text-vert">{formatMoney(product.price)}</p>
            <p className="mt-0.5 text-[12px] text-charbon/55">
              Prix catalogue. Le total de commande est recalculé et figé par le backend au moment de la validation.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <label htmlFor="qty" className="text-[12.5px] font-medium text-charbon/70">
                Quantité
              </label>
              <input
                id="qty"
                type="number"
                min={1}
                max={99}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Math.min(99, Number(event.target.value) || 1)))}
                className="w-16 rounded-lg border border-sable bg-white px-2 py-1.5 text-[13px]"
              />
            </div>
            <Button
              className="mt-3 w-full"
              disabled={!inStock}
              onClick={() => {
                add({ productId: product.id, name: product.name, unitPriceLabel: product.price.amount }, quantity);
                push(`${product.name} × ${quantity} ajouté au panier.`, 'success');
              }}
            >
              {inStock ? 'Ajouter au panier' : 'Produit indisponible'}
            </Button>
            <p className="mt-2 text-[11px] leading-relaxed text-charbon/50">{DISCLAIMER}</p>
          </div>
          <ProductTwinPanel product={product} />
        </div>
      </div>
    </div>
  );
}
